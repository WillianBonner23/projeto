
estados = [
    {
        img: 'Resources/bebe.webp',
        min_year: 0,
        color: 'rgb(255, 255, 255)'
    },

    {
        img: 'Resources/negoney.webp',
        min_year: 5,
        color: 'rgb(198, 198, 198)'
    },

    {
        img: 'Resources/rayyyyy.png',
        min_year: 16,
        color: 'rgb(135, 135, 135)'
    },

    {
        img: 'Resources/willsmith.webp',
        min_year: 18,
        color: 'rgb(152, 152, 152)'
    },

    {
        img: 'Resources/velho.webp',
        min_year: 60,
        color: 'rgb(111, 111, 111)'
    },

    {
        img: 'Resources/velhadobro.webp',
        min_year: 80,
        color: 'rgb(53, 53, 53)'
    },

    {
        img: 'Resources/dead.webp',
        min_year: 100,
        color: 'rgb(0, 0, 0)'
    },

]


function checarIdade()
{

    let input = document.getElementById('input');
    let value = input.value;

    for (let i = estados.length; i > 0; i--)
    {
        let estado = estados[i - 1];
        if (value >= estado.min_year)
        {
            let img = document.getElementById('img');
            img.src = estado.img;
            document.body.style.backgroundColor = estado.color;
            break;
        }
    }
}