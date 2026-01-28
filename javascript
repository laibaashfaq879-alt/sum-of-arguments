<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>

<body>
    <p>This is my first JavaScript program</p>
    <p id="demo"></p>
    <p id="result"></p>

    <script>



        var value = Math.abs(45);
        document.getElementById("demo").innerHTML += "<br>" + value;

        var value = Math.acos(-1);
        document.getElementById("demo").innerHTML += "<br>" + value;

        var value = Math.asin(1);
        document.getElementById("demo").innerHTML += "<br>" + value;

        var value = Math.atan(1);
        document.getElementById("demo").innerHTML += "<br>" + value;



        function findMax() {
            var i;
            var max = 0;
            for (i = 0; i < arguments.length; i++) {
                if (arguments[i] > max) {
                    max = arguments[i];

                }
            }
            return max;
        }
        document.getElementById("result").innerHTML = "The maximum value is " + findMax(4, 5, 6, 7, 8, 9, 10);


    </script>
</body>

</html>
