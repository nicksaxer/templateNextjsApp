export type FieldElement = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

/** Says what is wrong with a field by its native validation rules. The browser's own text would be in the browser's language, not the app's. */
export default function validationMessage(input: FieldElement, label: string, invalidMessage?: string): string {
    const {validity} = input;
    if (validity.valid) {return '';}
    if (validity.valueMissing) {return `${label} is required.`;}
    if (invalidMessage) {return invalidMessage;}
    if (validity.tooShort && 'minLength' in input) {return `${label} must be at least ${input.minLength} characters long.`;}
    if (validity.typeMismatch || validity.patternMismatch) {return `${label} has an invalid format.`;}
    return input.validationMessage;
}
