/**
 * Hack hooks (lite useContext) para sistema de comunicação entre mensagem de evento global.
 * Pode ser usado em qualquer nível do projeto. Se comunica com os componentes entre A-Z
 * passando dados junto com evento, evitando o uso de props e providers
 *
 *
 * Como usar?
 *
 * const componentA () => {
 *     useEventListener.dispatchEvent('CustonEventName', { Hi:'Olá' });
 * }
 *
 * const componentZ () => {
 *     useEventListener.onEvent('CustonEventName', { ( data ) => {
 *          console.log(data.Hi) // Output: Olá
 *     }});
 * }
 *
 */
const useEventListener = {
  onEvent(custonEvent: any, callbackHandler: any) {
    document.addEventListener(custonEvent, (e) => callbackHandler(e.detail));
    return () => document.removeEventListener(custonEvent, callbackHandler);
  },
  dispatchEvent(custonEvent: any, data?: any) {
    document.dispatchEvent(new CustomEvent(custonEvent, { detail: data }));
  },
  removeEvent(custonEvent: any, callbackHandler: any) {
    document.removeEventListener(custonEvent, callbackHandler);
  },
};

export default useEventListener;
