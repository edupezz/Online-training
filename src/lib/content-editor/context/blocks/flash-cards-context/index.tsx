import useMediaSelector from "@hooks/useMediaSelector";
import { useBlockMenu } from "@lib/content-editor/hooks/useBlockMenu";
import { ContentSections } from "@models/Course/ContentSections";
import { Media } from "@models/Media";
import { Box } from "@mui/material";
import { LoadingBox } from "@ui/atoms/LoadingBox";
import { ListActions } from "@utils/ListActions";
import { useHandlerError } from "@utils/useHadlerError";
import { ReactNode, createContext, useCallback, useContext } from "react";

type FlashCardData = { cards: Partial<ContentSections.FlashCard>[] };

type FlashCardsContextProps = {
  data?: FlashCardData;
  addCard: () => void;
  removeCard: (index: number) => () => void;
  selectCardImage: (
    index: number,
    side: keyof ContentSections.FlashCard
  ) => (media: Media.MediaFile) => void;
  replaceCardImageForRandom: (
    index: number,
    side: keyof ContentSections.FlashCard
  ) => () => void;
  removeCardImage: (
    index: number,
    side: keyof ContentSections.FlashCard
  ) => () => void;
  updateCard: (
    index: number,
    side: keyof ContentSections.FlashCard,
    key: keyof ContentSections.FlashCard[typeof side]
  ) => (
    value: Partial<ContentSections.FlashCard[typeof side][typeof key]>
  ) => void;
};
const FlashCardsContext = createContext({} as FlashCardsContextProps);

type FlashCardsContextProviderProsp = {
  id: string;
  children: ReactNode | ReactNode[];
};

const FlashCardsProvider = ({
  id,
  children,
}: FlashCardsContextProviderProsp) => {
  const { data, updateByKey, dbId } = useBlockMenu<"flash-cards-grid">({ id });

  const { attachMedia, detachMedia } = useMediaSelector({
    id: dbId ?? id,
    type: "BLOCK",
  });

  const handlerAddCard = useCallback(() => {
    const cards = data!?.cards ?? [];
    cards.push({
      front: {
        type: "text",
        text: `Card ${cards.length + 1}`,
      },
      back: {
        type: "text",
        text: `
        <b>This is a Flash Card</b>
        <div>Select <b>this text</b> to change de <i>text format</i></div>
        `,
      },
    });

    updateByKey("cards", cards);
  }, [data]);

  const handlerRemoveCard = useCallback(
    (index: number) => () => {
      try {
        const newList = ListActions.removeByIndex(index, data?.cards ?? []);
        if (newList.length === 0) throw Error("You can`t remove all Cards");
        updateByKey("cards", newList);
      } catch (error) {
        useHandlerError(error);
      }
    },
    [data]
  );

  const removeCardImage = useCallback(
    (index: number, side: keyof ContentSections.FlashCard) => async () => {
      try {
        const card = data?.cards?.[index];
        if (!card || card[side]?.type === "text") return;
        card[side].media! && (await detachMedia(card[side].media!));
        updateByKey(`cards.${index}.${side}`, {
          ...card[side],
          media: undefined,
          background_image: undefined,
        });
      } catch (error) {
        useHandlerError(error);
      }
    },
    [data]
  );

  const handlerUpdateCard = useCallback(
    (
        index: number,
        side: keyof ContentSections.FlashCard,
        key: keyof ContentSections.FlashCard[typeof side]
      ) =>
      async (
        value: Partial<ContentSections.FlashCard[typeof side][typeof key]>
      ) => {
        const card = data?.cards?.[index];
        if (!card) return;
        if (key === "type") {
          if (value === "text") {
            await removeCardImage(index, side)();
            updateByKey(`cards.${index}.${side}`, { [key]: value, text: "" });
            return;
          }

          updateByKey(`cards.${index}.${side}`, { [key]: value });
          return;
        }
        updateByKey(`cards.${index}.${side}.${key}`, value);
      },
    [data]
  );

  const selectCardImage = useCallback(
    (index: number, side: keyof ContentSections.FlashCard) =>
      async (media: Media.MediaFile) => {
        const card = data?.cards?.[index];
        if (!card) return;

        try {
          if (card[side]?.media?.id)
            await detachMedia(card[side].media as Media.MediaFile);
          await attachMedia(media);
          updateByKey(`cards.${index}.${side}.media`, media);
        } catch (error) {
          useHandlerError(error);
        }
      },
    [data]
  );

  const replaceCardImageForRandom = useCallback(
    (index: number, side: keyof ContentSections.FlashCard) => async () => {
      const card = data?.cards?.[index];
      if (!card) return;

      try {
        if (card[side]?.media?.id)
          await detachMedia(card[side].media as Media.MediaFile);

        updateByKey(
          `cards.${index}.${side}.background_image`,
          `https://picsum.photos/seed/${String(
            new Date().getTime()
          ).trim()}/800/800`
        );
      } catch (error) {
        useHandlerError(error);
      }
    },
    [data]
  );

  if (!data)
    return (
      <Box>
        <LoadingBox size={36} />
      </Box>
    );

  return (
    <FlashCardsContext.Provider
      value={{
        data: data as FlashCardData,
        addCard: handlerAddCard,
        removeCard: handlerRemoveCard,
        removeCardImage,
        replaceCardImageForRandom,
        updateCard: handlerUpdateCard,
        selectCardImage,
      }}
    >
      {children}
    </FlashCardsContext.Provider>
  );
};

export const useFlashCards = () => {
  const {
    data,
    addCard,
    removeCard,
    updateCard,
    selectCardImage,
    removeCardImage,
    replaceCardImageForRandom,
  } = useContext(FlashCardsContext);
  return {
    data,
    addCard,
    removeCard,
    updateCard,
    selectCardImage,
    removeCardImage,
    replaceCardImageForRandom,
  };
};

export { FlashCardsProvider };
