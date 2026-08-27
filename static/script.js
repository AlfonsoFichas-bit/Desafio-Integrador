/* =========================================================
   FUNCIONES AUXILIARES
   ========================================================= */

function dec(n) {
    return Number(n).toFixed(6);
}

function dato(n) {
    return Number(n).toFixed(3);
}

function numero(valor) {
    return parseFloat(valor);
}

function mostrar(id) {
    document.getElementById(id).style.display = "block";
}


/*
   Muestra (x-a).

   Si a = 0:
   x

   Si a > 0:
   (x-a)

   Si a < 0:
   (x+a)
*/
function terminoX(a) {

    if (Math.abs(a) < 0.0000001) {
        return "x";
    }

    if (a > 0) {
        return "(x-" + dato(a) + ")";
    }

    return "(x+" + dato(Math.abs(a)) + ")";
}


/* =========================================================
   EJERCICIO 1
   ========================================================= */

function resolverEjercicio1() {

    let xa = numero(document.getElementById("xa").value);
    let xv = numero(document.getElementById("xv").value);

    if (isNaN(xa) || isNaN(xv)) {
        alert("Ingrese todos los datos.");
        return;
    }


    /* -----------------------------------------------------
       a) ERROR ABSOLUTO
       ----------------------------------------------------- */

    let Ea = Math.abs(xv - xa);


    /* -----------------------------------------------------
       b) ERROR RELATIVO
       ----------------------------------------------------- */

    let Er = (Ea / Math.abs(xv)) * 100;


    /* -----------------------------------------------------
       c) AREA
       ----------------------------------------------------- */

    let A = xv * xv;

    let derivadaA = 2 * xv;

    let dA = Math.abs(derivadaA) * Ea;


    /* -----------------------------------------------------
       d) ERROR RELATIVO DEL AREA
       ----------------------------------------------------- */

    let ErA = (dA / Math.abs(A)) * 100;


    /* -----------------------------------------------------
       MOSTRAR RESULTADOS
       ----------------------------------------------------- */

    document.getElementById("resultado1").innerHTML = `

        <div class="paso">

            <h3>a) Error absoluto</h3>

            <p>
                Comparamos el valor verdadero con el valor aproximado.
            </p>

            \\[
            E_a=|x_v-x_a|
            \\]

            <p>Reemplazamos los valores:</p>

            \\[
            E_a=
            |${dato(xv)}-${dato(xa)}|
            \\]

            <p>Efectuamos la operación:</p>

            \\[
            E_a=
            |${dec(xv-xa)}|
            \\]

            \\[
            \\boxed{
            E_a=${dec(Ea)}\\text{ cm}
            }
            \\]

        </div>


        <div class="paso">

            <h3>b) Error relativo porcentual</h3>

            <p>
                Utilizamos la fórmula del error relativo.
            </p>

            \\[
            E_r=
            \\frac{E_a}{|x_v|}\\times100
            \\]

            <p>Reemplazamos los valores:</p>

            \\[
            E_r=
            \\frac{${dec(Ea)}}{|${dato(xv)}|}
            \\times100
            \\]

            <p>Efectuamos las operaciones:</p>

            \\[
            E_r=
            ${dec(Er)}\\%
            \\]

            \\[
            \\boxed{
            E_r=${dec(Er)}\\%
            }
            \\]

        </div>


        <div class="paso">

            <h3>c) Propagación del error al área</h3>

            <p>
                El área de una placa cuadrada está dada por:
            </p>

            \\[
            A=x^2
            \\]

            <p>Derivamos:</p>

            \\[
            A'(x)=2x
            \\]

            <p>Reemplazamos el valor verdadero:</p>

            \\[
            A'(${dato(xv)})=
            2(${dato(xv)})
            \\]

            \\[
            A'(${dato(xv)})=
            ${dec(derivadaA)}
            \\]

            <p>Calculamos el área:</p>

            \\[
            A=
            (${dato(xv)})^2
            \\]

            \\[
            A=
            ${dec(A)}
            \\]

            \\[
            \\boxed{
            A=${dec(A)}\\text{ cm}^2
            }
            \\]

            <p>
                Utilizamos la propagación del error de primer orden:
            </p>

            \\[
            \\Delta A
            \\approx
            |A'(x)|\\Delta x
            \\]

            <p>Reemplazamos:</p>

            \\[
            \\Delta A=
            |${dec(derivadaA)}|
            (${dec(Ea)})
            \\]

            <p>Efectuamos la operación:</p>

            \\[
            \\Delta A=
            ${dec(dA)}
            \\]

            \\[
            \\boxed{
            \\Delta A=
            ${dec(dA)}
            \\text{ cm}^2
            }
            \\]

        </div>


        <div class="paso">

            <h3>d) Error relativo porcentual del área</h3>

            <p>
                Calculamos el error relativo del área.
            </p>

            \\[
            E_r(A)=
            \\frac{\\Delta A}{|A|}
            \\times100
            \\]

            <p>Reemplazamos:</p>

            \\[
            E_r(A)=
            \\frac{
            ${dec(dA)}
            }{
            ${dec(A)}
            }
            \\times100
            \\]

            <p>Efectuamos la operación:</p>

            \\[
            E_r(A)=
            ${dec(ErA)}\\%
            \\]

            \\[
            \\boxed{
            E_r(A)=
            ${dec(ErA)}\\%
            }
            \\]

        </div>


        <div class="respuesta">

            <h3>Resultados finales</h3>

            \\[
            \\boxed{
            E_a=${dec(Ea)}\\text{ cm}
            }
            \\]

            \\[
            \\boxed{
            E_r=${dec(Er)}\\%
            }
            \\]

            \\[
            \\boxed{
            \\Delta A=${dec(dA)}\\text{ cm}^2
            }
            \\]

            \\[
            \\boxed{
            E_r(A)=${dec(ErA)}\\%
            }
            \\]

        </div>

    `;

    mostrar("resultado1");

    MathJax.typesetPromise();
}


/* =========================================================
   EJERCICIO 2
   ========================================================= */

function resolverEjercicio2() {

    let x = numero(document.getElementById("x2").value);
    let a = numero(document.getElementById("a2").value);

    if (isNaN(x) || isNaN(a)) {
        alert("Ingrese todos los datos.");
        return;
    }


    /* -----------------------------------------------------
       DERIVADAS
       ----------------------------------------------------- */

    let f_a = Math.exp(a);
    let f1_a = Math.exp(a);
    let f2_a = Math.exp(a);
    let f3_a = Math.exp(a);


    /* -----------------------------------------------------
       POLINOMIOS
       ----------------------------------------------------- */

    let P1 =
        f_a +
        f1_a * (x - a);


    let P2 =
        f_a +
        f1_a * (x - a) +
        (f2_a / 2) * Math.pow(x - a, 2);


    /* -----------------------------------------------------
       VALOR REAL
       ----------------------------------------------------- */

    let real = Math.exp(x);


    /* -----------------------------------------------------
       ERRORES
       ----------------------------------------------------- */

    let Ea1 = Math.abs(real - P1);

    let Er1 =
        (Ea1 / Math.abs(real)) * 100;


    let Ea2 = Math.abs(real - P2);

    let Er2 =
        (Ea2 / Math.abs(real)) * 100;


    /* -----------------------------------------------------
       COTA DE LAGRANGE
       ----------------------------------------------------- */

    let cota =
        (Math.exp(x) / 6) *
        Math.pow(Math.abs(x - a), 3);


    /* -----------------------------------------------------
       EXPRESION x-a
       ----------------------------------------------------- */

    let tx = terminoX(a);


    /* =====================================================
       RESULTADO
       ===================================================== */

    document.getElementById("resultado2").innerHTML = `

        <div class="paso">

            <h3>a) Derivadas de la función</h3>

            <p>
                Partimos de la función:
            </p>

            \\[
            f(x)=e^x
            \\]

            <p>Calculamos las derivadas:</p>

            \\[
            f'(x)=e^x
            \\]

            \\[
            f''(x)=e^x
            \\]

            \\[
            f'''(x)=e^x
            \\]

            <p>
                Evaluamos las derivadas en
                \(a=${dato(a)}\):
            </p>

            \\[
            f(a)=e^{${dato(a)}}=
            ${dec(f_a)}
            \\]

            \\[
            f'(a)=
            e^{${dato(a)}}=
            ${dec(f1_a)}
            \\]

            \\[
            f''(a)=
            e^{${dato(a)}}=
            ${dec(f2_a)}
            \\]

        </div>


        <div class="paso">

            <h3>a) Polinomio de Taylor de grado 1</h3>

            <p>
                Utilizamos el polinomio de Taylor de primer grado:
            </p>

            \\[
            P_1(x)=
            f(a)+f'(a)(x-a)
            \\]


            ${
                Math.abs(a) < 0.0000001

                ?

                `

                \\[
                P_1(x)=
                1+x
                \\]

                <p>
                    Reemplazamos el valor de \(x\) dado al inicio
                    y efectuamos las operaciones matemáticas:
                </p>

                \\[
                P_1(${dato(x)})=
                1+${dato(x)}
                \\]

                \\[
                P_1(${dato(x)})=
                ${dec(P1)}
                \\]

                \\[
                \\boxed{
                P_1(${dato(x)})=
                ${dec(P1)}
                }
                \\]

                `

                :

                `

                \\[
                P_1(x)=
                ${dec(f_a)}
                +
                ${dec(f1_a)}
                (x-${dato(a)})
                \\]

                <p>
                    Reemplazamos el valor de \(x\) dado al inicio
                    y efectuamos las operaciones matemáticas:
                </p>

                \\[
                P_1(${dato(x)})=
                ${dec(f_a)}
                +
                ${dec(f1_a)}
                (${dato(x)}-${dato(a)})
                \\]

                \\[
                P_1(${dato(x)})=
                ${dec(f_a)}
                +
                ${dec(f1_a)}
                (${dec(x-a)})
                \\]

                \\[
                P_1(${dato(x)})=
                ${dec(P1)}
                \\]

                \\[
                \\boxed{
                P_1(${dato(x)})=
                ${dec(P1)}
                }
                \\]

                `
            }

        </div>


        <div class="paso">

            <h3>a) Polinomio de Taylor de grado 2</h3>

            <p>
                Agregamos el término de segundo grado:
            </p>

            \\[
            P_2(x)=
            f(a)+f'(a)(x-a)
            +
            \\frac{f''(a)}{2!}(x-a)^2
            \\]


            ${
                Math.abs(a) < 0.0000001

                ?

                `

                \\[
                P_2(x)=
                1+x+
                \\frac{x^2}{2}
                \\]

                <p>
                    Reemplazamos el valor de \(x\) dado al inicio
                    y efectuamos las operaciones matemáticas:
                </p>

                \\[
                P_2(${dato(x)})=
                1+${dato(x)}
                +
                \\frac{(${dato(x)})^2}{2}
                \\]

                <p>Primero calculamos el cuadrado:</p>

                \\[
                (${dato(x)})^2=
                ${dec(x*x)}
                \\]

                <p>Dividimos entre 2:</p>

                \\[
                \\frac{${dec(x*x)}}{2}
                =
                ${dec((x*x)/2)}
                \\]

                <p>Finalmente efectuamos la suma:</p>

                \\[
                P_2(${dato(x)})=
                1+
                ${dato(x)}+
                ${dec((x*x)/2)}
                \\]

                \\[
                P_2(${dato(x)})=
                ${dec(P2)}
                \\]

                \\[
                \\boxed{
                P_2(${dato(x)})=
                ${dec(P2)}
                }
                \\]

                `

                :

                `

                \\[
                P_2(x)=
                ${dec(f_a)}
                +
                ${dec(f1_a)}
                (x-${dato(a)})
                +
                \\frac{${dec(f2_a)}}{2}
                (x-${dato(a)})^2
                \\]

                <p>
                    Reemplazamos el valor de \(x\) dado al inicio:
                </p>

                \\[
                P_2(${dato(x)})=
                ${dec(f_a)}
                +
                ${dec(f1_a)}
                (${dato(x)}-${dato(a)})
                +
                \\frac{${dec(f2_a)}}{2}
                (${dato(x)}-${dato(a)})^2
                \\]

                <p>Calculamos \(x-a\):</p>

                \\[
                x-a=
                ${dato(x)}-${dato(a)}
                =
                ${dec(x-a)}
                \\]

                <p>Reemplazamos:</p>

                \\[
                P_2(${dato(x)})=
                ${dec(f_a)}
                +
                ${dec(f1_a)}
                (${dec(x-a)})
                +
                \\frac{${dec(f2_a)}}{2}
                (${dec(x-a)})^2
                \\]

                <p>Efectuamos las operaciones:</p>

                \\[
                P_2(${dato(x)})=
                ${dec(P2)}
                \\]

                \\[
                \\boxed{
                P_2(${dato(x)})=
                ${dec(P2)}
                }
                \\]

                `
            }

        </div>


        <div class="paso">

            <h3>b) Aproximación de \(e^x\)</h3>

            <p>
                Una vez obtenidos los polinomios, utilizamos
                el valor de \(x\) ingresado.
            </p>

            \\[
            P_1(${dato(x)})=
            ${dec(P1)}
            \\]

            \\[
            P_2(${dato(x)})=
            ${dec(P2)}
            \\]

            <div class="comparacion">

                <div class="caja">

                    <h3>Grado 1</h3>

                    \\[
                    \\boxed{
                    P_1(${dato(x)})=
                    ${dec(P1)}
                    }
                    \\]

                </div>

                <div class="caja">

                    <h3>Grado 2</h3>

                    \\[
                    \\boxed{
                    P_2(${dato(x)})=
                    ${dec(P2)}
                    }
                    \\]

                </div>

            </div>

        </div>


        <div class="paso">

            <h3>c) Valor real</h3>

            <p>
                Calculamos directamente el valor real de la función.
            </p>

            \\[
            f(x)=e^x
            \\]

            <p>Reemplazamos \(x\):</p>

            \\[
            f(${dato(x)})=
            e^{${dato(x)}}
            \\]

            <p>Efectuamos la operación:</p>

            \\[
            f(${dato(x)})=
            ${dec(real)}
            \\]

            \\[
            \\boxed{
            f(${dato(x)})=
            ${dec(real)}
            }
            \\]

        </div>


        <div class="paso">

            <h3>c) Error de \(P_1\)</h3>

            <p>
                Comparamos el valor real con la aproximación
                de Taylor de grado 1.
            </p>

            \\[
            E_a=
            |f(x)-P_1(x)|
            \\]

            <p>Reemplazamos los valores:</p>

            \\[
            E_a=
            |${dec(real)}-${dec(P1)}|
            \\]

            <p>Efectuamos la operación:</p>

            \\[
            E_a=
            ${dec(Ea1)}
            \\]

            \\[
            \\boxed{
            E_a(P_1)=
            ${dec(Ea1)}
            }
            \\]

            <p>Calculamos el error relativo:</p>

            \\[
            E_r=
            \\frac{E_a}{|f(x)|}
            \\times100
            \\]

            \\[
            E_r=
            \\frac{
            ${dec(Ea1)}
            }{
            ${dec(real)}
            }
            \\times100
            \\]

            \\[
            \\boxed{
            E_r(P_1)=
            ${dec(Er1)}\\%
            }
            \\]

        </div>


        <div class="paso">

            <h3>c) Error de \(P_2\)</h3>

            <p>
                Ahora calculamos el error de la aproximación
                de segundo grado.
            </p>

            \\[
            E_a=
            |f(x)-P_2(x)|
            \\]

            <p>Reemplazamos:</p>

            \\[
            E_a=
            |${dec(real)}-${dec(P2)}|
            \\]

            <p>Efectuamos la operación:</p>

            \\[
            E_a=
            ${dec(Ea2)}
            \\]

            \\[
            \\boxed{
            E_a(P_2)=
            ${dec(Ea2)}
            }
            \\]

            <p>Calculamos el error relativo:</p>

            \\[
            E_r=
            \\frac{
            ${dec(Ea2)}
            }{
            ${dec(real)}
            }
            \\times100
            \\]

            \\[
            \\boxed{
            E_r(P_2)=
            ${dec(Er2)}\\%
            }
            \\]

        </div>


        <div class="paso">

            <h3>d) Cota del error mediante Lagrange</h3>

            <p>
                Para un polinomio de Taylor de grado 2:
            </p>

            \\[
            R_2(x)=
            \\frac{f'''(\\xi)}{3!}
            (x-a)^3
            \\]

            <p>
                Como \(f(x)=e^x\):
            </p>

            \\[
            f'''(\\xi)=e^\\xi
            \\]

            <p>Por lo tanto:</p>

            \\[
            |R_2(x)|
            \\leq
            \\frac{
            e^x
            }{6}
            |x-a|^3
            \\]

            <p>Reemplazamos los valores:</p>

            \\[
            |R_2(${dato(x)})|
            \\leq
            \\frac{
            e^{${dato(x)}}
            }{6}
            |
            ${dato(x)}-${dato(a)}
            |^3
            \\]

            <p>Calculamos:</p>

            \\[
            |x-a|=
            |${dato(x)}-${dato(a)}|
            =
            ${dec(Math.abs(x-a))}
            \\]

            \\[
            |R_2(${dato(x)})|
            \\leq
            ${dec(cota)}
            \\]

            \\[
            \\boxed{
            |R_2(${dato(x)})|
            \\leq
            ${dec(cota)}
            }
            \\]

        </div>


        <div class="paso">

            <h3>Comparación del error</h3>

            <p>
                Comparamos el error real de \(P_2\) con la
                cota de Lagrange.
            </p>

            \\[
            E_a(P_2)=
            ${dec(Ea2)}
            \\]

            \\[
            \\text{Cota}=
            ${dec(cota)}
            \\]

            \\[
            ${dec(Ea2)}
            <
            ${dec(cota)}
            \\]

            \\[
            \\boxed{
            E_a(P_2)<\\text{Cota de Lagrange}
            }
            \\]

        </div>


        <div class="respuesta">

            <h3>Resultados finales</h3>

            ${
                Math.abs(a) < 0.0000001

                ?

                `

                \\[
                \\boxed{
                P_1(x)=1+x
                }
                \\]

                \\[
                \\boxed{
                P_2(x)=
                1+x+\\frac{x^2}{2}
                }
                \\]

                `

                :

                `

                \\[
                \\boxed{
                P_1(x)=
                ${dec(f_a)}
                +
                ${dec(f1_a)}
                ${tx}
                }
                \\]

                \\[
                \\boxed{
                P_2(x)=
                ${dec(f_a)}
                +
                ${dec(f1_a)}
                ${tx}
                +
                \\frac{${dec(f2_a)}}{2}
                ${tx}^2
                }
                \\]

                `
            }

            \\[
            \\boxed{
            P_1(${dato(x)})=
            ${dec(P1)}
            }
            \\]

            \\[
            \\boxed{
            P_2(${dato(x)})=
            ${dec(P2)}
            }
            \\]

            \\[
            \\boxed{
            f(${dato(x)})=
            ${dec(real)}
            }
            \\]

            \\[
            \\boxed{
            E_a(P_1)=
            ${dec(Ea1)}
            }
            \\]

            \\[
            \\boxed{
            E_a(P_2)=
            ${dec(Ea2)}
            }
            \\]

            \\[
            \\boxed{
            E_r(P_1)=
            ${dec(Er1)}\\%
            }
            \\]

            \\[
            \\boxed{
            E_r(P_2)=
            ${dec(Er2)}\\%
            }
            \\]

            \\[
            \\boxed{
            \\text{Cota}=
            ${dec(cota)}
            }
            \\]

        </div>

    `;

    mostrar("resultado2");

    MathJax.typesetPromise();
}


/* =========================================================
   EJERCICIO 3
   ========================================================= */

function resolverEjercicio3() {

    let L =
        numero(document.getElementById("L").value);

    let dL =
        numero(document.getElementById("dL").value);

    let T =
        numero(document.getElementById("T").value);

    let dT =
        numero(document.getElementById("dT").value);

    let gReal =
        numero(document.getElementById("gReal").value);


    if (
        isNaN(L) ||
        isNaN(dL) ||
        isNaN(T) ||
        isNaN(dT) ||
        isNaN(gReal)
    ) {

        alert("Ingrese todos los datos.");

        return;

    }


    /* -----------------------------------------------------
       a) g
       ----------------------------------------------------- */

    let g =
        (4 * Math.PI * Math.PI * L) /
        Math.pow(T, 2);


    /* -----------------------------------------------------
       ERROR ABSOLUTO
       ----------------------------------------------------- */

    let Ea =
        Math.abs(gReal - g);


    /* -----------------------------------------------------
       ERROR RELATIVO
       ----------------------------------------------------- */

    let Er =
        (Ea / Math.abs(gReal)) * 100;


    /* -----------------------------------------------------
       b) DERIVADAS
       ----------------------------------------------------- */

    let dg_dL =
        (4 * Math.PI * Math.PI) /
        Math.pow(T, 2);


    let dg_dT =
        (-8 * Math.PI * Math.PI * L) /
        Math.pow(T, 3);


    /* -----------------------------------------------------
       c) PROPAGACION
       ----------------------------------------------------- */

    let parteL =
        Math.abs(dg_dL) * dL;


    let parteT =
        Math.abs(dg_dT) * dT;


    let dg =
        parteL + parteT;


    let coherente =
        dg >= Ea;


    /* -----------------------------------------------------
       d) TAYLOR
       ----------------------------------------------------- */

    let a = 2;


    let g_a =
        (4 * Math.PI * Math.PI * L) /
        Math.pow(a, 2);


    let dg_a =
        (-8 * Math.PI * Math.PI * L) /
        Math.pow(a, 3);


    let P1 =
        g_a +
        dg_a * (T - a);


    let diferencia =
        Math.abs(g - P1);


    /* =====================================================
       MOSTRAR RESULTADOS
       ===================================================== */

    document.getElementById("resultado3").innerHTML = `

        <div class="paso">

            <h3>a) Cálculo de \(g\)</h3>

            <p>
                Utilizamos la fórmula del péndulo simple.
            </p>

            \\[
            g=
            \\frac{4\\pi^2L}{T^2}
            \\]

            <p>Reemplazamos los valores:</p>

            \\[
            g=
            \\frac{
            4\\pi^2(${dato(L)})
            }{
            (${dato(T)})^2
            }
            \\]

            <p>Calculamos \(T^2\):</p>

            \\[
            (${dato(T)})^2=
            ${dec(T*T)}
            \\]

            <p>Finalmente:</p>

            \\[
            g=
            ${dec(g)}
            \\]

            \\[
            \\boxed{
            g_{exp}=
            ${dec(g)}
            \\text{ m/s}^2
            }
            \\]

        </div>


        <div class="paso">

            <h3>a) Error absoluto</h3>

            \\[
            E_a=
            |g_{real}-g_{exp}|
            \\]

            <p>Reemplazamos:</p>

            \\[
            E_a=
            |${dato(gReal)}-${dec(g)}|
            \\]

            <p>Efectuamos la operación:</p>

            \\[
            E_a=
            ${dec(Ea)}
            \\]

            \\[
            \\boxed{
            E_a=
            ${dec(Ea)}
            \\text{ m/s}^2
            }
            \\]

        </div>


        <div class="paso">

            <h3>a) Error relativo porcentual</h3>

            \\[
            E_r=
            \\frac{E_a}{|g_{real}|}
            \\times100
            \\]

            <p>Reemplazamos:</p>

            \\[
            E_r=
            \\frac{
            ${dec(Ea)}
            }{
            ${dato(gReal)}
            }
            \\times100
            \\]

            \\[
            E_r=
            ${dec(Er)}\\%
            \\]

            \\[
            \\boxed{
            E_r=
            ${dec(Er)}\\%
            }
            \\]

        </div>


        <div class="paso">

            <h3>b) Derivada parcial respecto a \(L\)</h3>

            \\[
            g=
            4\\pi^2LT^{-2}
            \\]

            \\[
            \\frac{\\partial g}{\\partial L}
            =
            \\frac{4\\pi^2}{T^2}
            \\]

            <p>Reemplazamos \(T\):</p>

            \\[
            \\frac{\\partial g}{\\partial L}
            =
            \\frac{
            4\\pi^2
            }{
            (${dato(T)})^2
            }
            \\]

            \\[
            \\frac{\\partial g}{\\partial L}
            =
            ${dec(dg_dL)}
            \\]

            \\[
            \\boxed{
            \\frac{\\partial g}{\\partial L}
            =
            ${dec(dg_dL)}
            }
            \\]

        </div>


        <div class="paso">

            <h3>b) Derivada parcial respecto a \(T\)</h3>

            \\[
            g=
            4\\pi^2LT^{-2}
            \\]

            \\[
            \\frac{\\partial g}{\\partial T}
            =
            -8\\pi^2LT^{-3}
            \\]

            <p>Reemplazamos los valores:</p>

            \\[
            \\frac{\\partial g}{\\partial T}
            =
            -\\frac{
            8\\pi^2(${dato(L)})
            }{
            (${dato(T)})^3
            }
            \\]

            \\[
            \\frac{\\partial g}{\\partial T}
            =
            ${dec(dg_dT)}
            \\]

            \\[
            \\boxed{
            \\frac{\\partial g}{\\partial T}
            =
            ${dec(dg_dT)}
            }
            \\]

        </div>


        <div class="paso">

            <h3>c) Propagación del error</h3>

            \\[
            \\Delta g\\approx
            \\left|
            \\frac{\\partial g}{\\partial L}
            \\right|
            \\Delta L
            +
            \\left|
            \\frac{\\partial g}{\\partial T}
            \\right|
            \\Delta T
            \\]

            <p>Reemplazamos:</p>

            \\[
            \\Delta g\\approx
            |${dec(dg_dL)}|
            (${dato(dL)})
            +
            |${dec(dg_dT)}|
            (${dato(dT)})
            \\]

            <p>Calculamos cada parte:</p>

            \\[
            \\Delta g_L=
            ${dec(parteL)}
            \\]

            \\[
            \\Delta g_T=
            ${dec(parteT)}
            \\]

            <p>Sumamos:</p>

            \\[
            \\Delta g=
            ${dec(parteL)}
            +
            ${dec(parteT)}
            \\]

            \\[
            \\Delta g=
            ${dec(dg)}
            \\]

            \\[
            \\boxed{
            \\Delta g=
            ${dec(dg)}
            \\text{ m/s}^2
            }
            \\]

        </div>


        <div class="paso">

            <h3>c) Comparación</h3>

            <p>
                Comparamos el error absoluto con el error propagado.
            </p>

            \\[
            E_a=
            ${dec(Ea)}
            \\]

            \\[
            \\Delta g=
            ${dec(dg)}
            \\]

            \\[
            ${dec(Ea)}
            ${coherente ? "\\leq" : ">"}
            ${dec(dg)}
            \\]

            \\[
            \\boxed{
            ${coherente
                ? "E_a\\leq\\Delta g"
                : "E_a>\\Delta g"}
            }
            \\]

            <p>
                ${
                    coherente
                    ? "La incertidumbre propagada cubre el error observado."
                    : "La incertidumbre propagada no cubre completamente el error observado."
                }
            </p>

        </div>


        <div class="paso">

            <h3>d) Taylor de grado 1</h3>

            <p>
                Consideramos \(L\) constante y trabajamos
                respecto a \(T\).
            </p>

            \\[
            g(T)=
            \\frac{
            4\\pi^2(${dato(L)})
            }{
            T^2
            }
            \\]

            <p>Tomamos:</p>

            \\[
            T_0=2
            \\]

        </div>


        <div class="paso">

            <h3>d) Cálculo de \(g(2)\)</h3>

            \\[
            g(2)=
            \\frac{
            4\\pi^2(${dato(L)})
            }{
            2^2
            }
            \\]

            \\[
            g(2)=
            ${dec(g_a)}
            \\]

            \\[
            \\boxed{
            g(2)=
            ${dec(g_a)}
            }
            \\]

        </div>


        <div class="paso">

            <h3>d) Cálculo de \(g'(2)\)</h3>

            \\[
            g'(T)=
            -\\frac{
            8\\pi^2L
            }{
            T^3
            }
            \\]

            <p>Reemplazamos \(T=2\):</p>

            \\[
            g'(2)=
            -\\frac{
            8\\pi^2(${dato(L)})
            }{
            2^3
            }
            \\]

            \\[
            g'(2)=
            ${dec(dg_a)}
            \\]

            \\[
            \\boxed{
            g'(2)=
            ${dec(dg_a)}
            }
            \\]

        </div>


        <div class="paso">

            <h3>d) Polinomio de Taylor</h3>

            \\[
            P_1(T)=
            g(2)+g'(2)(T-2)
            \\]

            <p>Reemplazamos los valores:</p>

            \\[
            P_1(T)=
            ${dec(g_a)}
            +
            (${dec(dg_a)})
            (T-2)
            \\]

            <p>
                Ahora reemplazamos el valor de \(T\) ingresado:
            </p>

            \\[
            P_1(${dato(T)})=
            ${dec(g_a)}
            +
            (${dec(dg_a)})
            (${dato(T)}-2)
            \\]

            <p>Calculamos:</p>

            \\[
            ${dato(T)}-2=
            ${dec(T-2)}
            \\]

            \\[
            P_1(${dato(T)})=
            ${dec(g_a)}
            +
            (${dec(dg_a)})
            (${dec(T-2)})
            \\]

            \\[
            P_1(${dato(T)})=
            ${dec(P1)}
            \\]

            \\[
            \\boxed{
            P_1(${dato(T)})=
            ${dec(P1)}
            \\text{ m/s}^2
            }
            \\]

        </div>


        <div class="paso">

            <h3>Comparación entre cálculo directo y Taylor</h3>

            <p>
                Comparamos ambos resultados.
            </p>

            \\[
            g_{directo}=
            ${dec(g)}
            \\]

            \\[
            g_{Taylor}=
            ${dec(P1)}
            \\]

            <p>Calculamos la diferencia:</p>

            \\[
            |g_{directo}-g_{Taylor}|
            =
            |${dec(g)}-${dec(P1)}|
            \\]

            \\[
            =
            ${dec(diferencia)}
            \\]

            \\[
            \\boxed{
            \\text{Diferencia}=
            ${dec(diferencia)}
            \\text{ m/s}^2
            }
            \\]

        </div>


        <div class="paso">

            <h3>Relación entre Taylor y propagación del error</h3>

            <p>
                La aproximación de Taylor de primer orden permite
                representar el cambio de una función mediante su derivada.
            </p>

            \\[
            f(x+\\Delta x)
            \\approx
            f(x)+f'(x)\\Delta x
            \\]

            Por lo tanto:

            \\[
            \\Delta f
            \\approx
            f'(x)\\Delta x
            \\]

            Para el valor absoluto:

            \\[
            |\\Delta f|
            \\approx
            |f'(x)|\\Delta x
            \\]

            \\[
            \\boxed{
            \\text{Taylor de primer orden}
            \\Longrightarrow
            \\text{Propagación del error}
            }
            \\]

        </div>


        <div class="respuesta">

            <h3>Resultados finales</h3>

            \\[
            \\boxed{
            g_{exp}=
            ${dec(g)}
            \\text{ m/s}^2
            }
            \\]

            \\[
            \\boxed{
            E_a=
            ${dec(Ea)}
            \\text{ m/s}^2
            }
            \\]

            \\[
            \\boxed{
            E_r=
            ${dec(Er)}\\%
            }
            \\]

            \\[
            \\boxed{
            \\Delta g=
            ${dec(dg)}
            \\text{ m/s}^2
            }
            \\]

            \\[
            \\boxed{
            P_1(${dato(T)})=
            ${dec(P1)}
            \\text{ m/s}^2
            }
            \\]

            \\[
            \\boxed{
            \\text{Diferencia}=
            ${dec(diferencia)}
            \\text{ m/s}^2
            }
            \\]

        </div>

    `;

    mostrar("resultado3");

    MathJax.typesetPromise();
}
setTimeout(() => { const btn1 = document.getElementById('btn-ej1'); if(btn1) btn1.onclick = resolverEjercicio1; const btn2 = document.getElementById('btn-ej2'); if(btn2) btn2.onclick = resolverEjercicio2; const btn3 = document.getElementById('btn-ej3'); if(btn3) btn3.onclick = resolverEjercicio3; }, 100);
