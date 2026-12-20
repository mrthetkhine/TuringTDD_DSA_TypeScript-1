import validDelimiter from "../../src/datastructure/validDelimiter";

describe('delimiter', () => {
    test('basecase ',()=>{
        expect(validDelimiter('c[d]')).toBe(true);
        expect(validDelimiter('c[d')).toBe(false);
        expect(validDelimiter('cd]')).toBe(false);
    });
    test('complex case ',()=>{
        expect(validDelimiter('c[d[e]]')).toBe(true);
        expect(validDelimiter('c[d][e]')).toBe(true);
        expect(validDelimiter('c[[d]')).toBe(false);
        expect(validDelimiter('cd]]')).toBe(false);
    });
    test('mixed delimiter ',()=>{
        expect(validDelimiter('a{b[c]d}e')).toBe(true);
        expect(validDelimiter('a{(b)[c](d)}{e}')).toBe(true);

        expect(validDelimiter('a{b[cd}e')).toBe(false);
        expect(validDelimiter('a{(b)[c(d)}{e}')).toBe(false);
        expect(validDelimiter('a(b)[c(d)}{e}')).toBe(false);
    });
})