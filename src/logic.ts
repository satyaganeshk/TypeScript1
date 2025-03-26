export function split(input: string): string {
    return input.replace(/[_A-Z]/g, match => (match === '_' ? ' ' : ` ${match}`)).trim();
}

export function join(str1: string, str2: string): string {
    return str1 + str2;
}

export function leap(input: number): boolean {
    return (input % 4 === 0 && input % 100 !== 0) || input % 400 === 0;
}

export function handshake(input: any): string[] {
    const actions = ['wink', 'double blink', 'close your eyes', 'jump'];
    let binary = input.toString(2);
    while (binary.length < 5) {
        binary = '0' + binary;
    }

    const result: string[] = [];

    for (let i = 0; i < 4; i++) {
        if (binary[4 - i] === '1') {
            result.push(actions[i]);
        }
    }

    if (binary[0] === '1') {
        result.reverse();
    }

    return result;
}

console.log(leap(2000));
console.log(handshake(26));