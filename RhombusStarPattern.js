        //    ****
        //     ****
        //      ****
        //       ****

       let rows = 4;
let stars = 4;

for (let i = 0; i < rows; i++) {
    let pattern = '';

    for (let k = 0; k < i; k++) {
        pattern += ' ';
    }

    for (let j = 0; j < stars; j++) {
        pattern += '*';
    }

    console.log(pattern);
}
