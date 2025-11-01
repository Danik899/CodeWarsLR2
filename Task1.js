function hasTwoCubeSums(target)
{
    let solutions = [];
    for (let x = 1; x ** 3 < target; x++) 

   {
        for (let y = x + 1; y ** 3 < target; y++) 
        {
            if (x ** 3 + y ** 3 === target) 
            {
                solutions.push([x, y]);
                if (solutions.length >= 2) 
                {
                    return true;
                }
            }
        }
    }
    return false;

}
