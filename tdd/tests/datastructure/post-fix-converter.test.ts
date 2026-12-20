import toPostfix from "../../src/datastructure/toPostfix";

describe('post-fix-converter', () => {
    test('test base ', () => {
        expect(toPostfix("A+B")).toEqual("AB+");
        expect(toPostfix("A-B")).toEqual("AB-");

    });
    test('test mixed operator same precedence ', () => {
        expect(toPostfix("A+B-C")).toEqual("AB+C-");
        expect(toPostfix("A-B+C")).toEqual("AB-C+");
        expect(toPostfix("A-B+C-D")).toEqual("AB-C+D-");

        expect(toPostfix("A/B*C")).toEqual("AB/C*");
    });
    test('test mixed precedence ', () => {
        expect(toPostfix("A*B+C")).toEqual("AB*C+");
        expect(toPostfix("A+B*C")).toEqual("ABC*+");
        expect(toPostfix("A/B*C-D")).toEqual("AB/C*D-");
    });
    test('test parenthesis', () => {
        expect(toPostfix("A*(B+C)")).toEqual("ABC+*");
        expect(toPostfix("A*(B/C)")).toEqual("ABC/*");
        expect(toPostfix("A+(B/C)")).toEqual("ABC/+");
        expect(toPostfix("A+(B-C*D)")).toEqual("ABCD*-+");
    })
    test('test nested parenthesis', () => {
        expect(toPostfix("A*(B+(C-D))")).toEqual("ABCD-+*");
        expect(toPostfix("(A+B)*(C-D)")).toEqual("AB+CD-*");
    })
})