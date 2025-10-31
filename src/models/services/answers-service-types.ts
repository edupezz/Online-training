export namespace AnswersServiceTypes {
  export type CreateInput = {
    course_id: number;
    module_id?: number;
    lesson_id: number;
    block_id: number;
    answer: any;
  };
}
