import { ContentSections } from "@models/Course/ContentSections";
import { createContext, ReactNode } from "react";
import { ComponentActions } from "../../@types/blocks";
import { useRefRegisterFn } from "../../hooks/useRefRegister";

type Key = keyof ContentSections.ContentSectionsBase;
type Data<
  Key extends keyof ContentSections.ContentSectionsBase = keyof ContentSections.ContentSectionsBase
> = Partial<ContentSections.ContentSectionsBase[Key]["data"]> & {
  styles?: ContentSections.BlockStyle;
};

export type BlockContextProps<
  Key extends keyof ContentSections.ContentSectionsBase = keyof ContentSections.ContentSectionsBase,
  ActionsType = {}
> = {
  actions: ComponentActions<Data<Key>, ActionsType>;
  register: useRefRegisterFn<Data<Key>>;
  editable?: boolean;
};

export const BlockContext = createContext<BlockContextProps>(
  {} as BlockContextProps
);

type BlockContextProviderProps<
  T extends { [key: string]: any } = {},
  ActionsType extends Object = any
> = {
  children: ReactNode | ReactNode[];
  actions: ComponentActions<Data<Key>, ActionsType>;
  register: useRefRegisterFn<T>;
  editable?: boolean;
};

export const BlockContextProvider = ({
  children,
  actions,
  register,
  editable = false,
}: BlockContextProviderProps) => {
  return (
    <BlockContext.Provider value={{ actions, register, editable }}>
      {children}
    </BlockContext.Provider>
  );
};
