function apply (value , fn ) { 
    const first = fn(value);
    const second = fn(first)
    const third = fn(second)

        return fn(third);
    }

    console.log(apply(2 , (n) => n * 4 )) ;


