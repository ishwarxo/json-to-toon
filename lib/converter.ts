import { encode } from '@toon-format/toon';

export function jsonToToon(json: any): string {
  try {
    // The library might throw if input is invalid, so we wrap in try-catch
    // The user example showed: import { encode } from '@toon-format/toon'
    // console.log(encode(data))

    if (json === undefined) return 'undefined';
    if (json === null) return 'null';

    // Ensure we are passing a valid object/array to the encoder
    return encode(json);
  } catch (error) {
    console.error('TOON conversion error:', error);
    // Fallback or error message
    return `Error converting to TOON: ${(error as Error).message}`;
  }
}
