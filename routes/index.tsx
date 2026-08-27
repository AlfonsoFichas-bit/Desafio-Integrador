import { Head } from "fresh/runtime";
import { define } from "../utils.ts";

export default define.page(function Ejercicios() {
  return (
    <>
      <Head>
        <title>Desafío Integrador - Metodos Numericos</title>
        <link rel="stylesheet" href="/estilos.css" />
        <script dangerouslySetInnerHTML={{ __html: `
          window.MathJax = {
            tex: {
              inlineMath: [['$', '$'], ['\\\\(', '\\\\)']],
              displayMath: [['\\\\[', '\\\\]']]
            }
          };
        `}} />
        <script async src="https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-mml-chtml.js"></script>
      </Head>

      <header>
          <h1>Desafío Integrador</h1>
          <h2>Metodos Numericos</h2>
          <p>Error Absoluto · Error Relativo · Taylor · Propagación del Error</p>
      </header>

      <main>
        {/* EJERCICIO 1 */}
        <section class="ejercicio">
            <h2>Ejercicio 1</h2>
            <h3 class="titulo">Error absoluto, relativo y propagación</h3>
            <div class="enunciado">
                <h3>Enunciado completo</h3>
                <p>Un ingeniero mide el lado de una placa cuadrada y obtiene <b>xa = 12.4 cm</b>, mientras que el valor de referencia (certificado) es <b>xv = 12.5 cm</b>.</p>
                <p><b>a)</b> Calcule el error absoluto Ea.</p>
                <p><b>b)</b> Calcule el error relativo porcentual Er(%).</p>
                <p><b>c)</b> Si el área de la placa se calcula como A = x², estime el error absoluto propagado al área usando ΔA ≈ |A'(x)| Δx, con Δx = Ea y x = xv.</p>
                <p><b>d)</b> Calcule el error relativo porcentual propagado al área, Er(A)(%).</p>
            </div>
            <div class="datos">
                <h3>Ingresar datos</h3>
                <div class="inputs">
                    <div>
                        <label>xa</label>
                        <input type="number" id="xa" value="12.4" step="any" />
                    </div>
                    <div>
                        <label>xv</label>
                        <input type="number" id="xv" value="12.5" step="any" />
                    </div>
                </div>
                <button id="btn-ej1">Resolver ejercicio 1</button>
            </div>
            <div id="resultado1" class="resultado"></div>
        </section>

        {/* EJERCICIO 2 */}
        <section class="ejercicio">
            <h2>Ejercicio 2</h2>
            <h3 class="titulo">Taylor, error de aproximación y residuo de Lagrange</h3>
            <div class="enunciado">
                <h3>Enunciado completo</h3>
                <p>Sea <b>f(x) = eˣ</b>.</p>
                <p><b>a)</b> Obtenga el polinomio de Taylor de grado 1 y de grado 2 alrededor de a = 0.</p>
                <p><b>b)</b> Utilice ambos polinomios para aproximar e⁰·³.</p>
                <p><b>c)</b> Compare cada aproximación con el valor real de e⁰·³ (calculadora), calculando el error absoluto y el error relativo porcentual de cada una.</p>
                <p><b>d)</b> Utilizando el residuo de Lagrange R₂(x) = f'''(ξ)x³ / 3!, con ξ ∈ (0, 0.3), obtenga una cota superior del error de truncamiento para P₂(0.3) (acote eξ por e⁰·³) y compárela con el error absoluto real obtenido en el inciso (c).</p>
            </div>
            <div class="datos">
                <h3>Ingresar datos</h3>
                <div class="inputs">
                    <div>
                        <label>x</label>
                        <input type="number" id="x2" value="0.3" step="any" />
                    </div>
                    <div>
                        <label>a</label>
                        <input type="number" id="a2" value="0" step="any" />
                    </div>
                </div>
                <button id="btn-ej2">Resolver ejercicio 2</button>
            </div>
            <div id="resultado2" class="resultado"></div>
        </section>

        {/* EJERCICIO 3 */}
        <section class="ejercicio">
            <h2>Ejercicio 3</h2>
            <h3 class="titulo">Síntesis integradora</h3>
            <div class="enunciado">
                <h3>Enunciado completo</h3>
                <p>La aceleración de la gravedad se estima experimentalmente mediante un péndulo simple usando la fórmula:</p>
                <div class="formula">
                    {"\\[ g=\\frac{4\\pi^2L}{T^2} \\]"}
                </div>
                <p>donde L es la longitud del péndulo y T el período de oscilación.</p>
                <p>En el laboratorio se midió <b>L = 1.000 m</b> con <b>ΔL = 0.002 m</b>, y <b>T = 2.006 s</b> con <b>ΔT = 0.004 s</b>.</p>
                <p><b>a)</b> Calcule el valor experimental de g y compárelo con greal = 9.8 m/s² mediante el error absoluto y el error relativo porcentual.</p>
                <p><b>b)</b> Calcule las derivadas parciales ∂g/∂L y ∂g/∂T.</p>
                <p><b>c)</b> Estime Δg por propagación del error y compárelo con el error absoluto obtenido en el inciso (a). ¿La incertidumbre experimental es coherente con la discrepancia observada?</p>
                <p><b>d)</b> Considerando g como función de T solamente, con L fijo, obtenga el polinomio de Taylor de grado 1 de g(T) alrededor de T = 2 y utilícelo para estimar g(2.006). Compare este resultado con el cálculo directo del inciso (a) y discuta la relación entre la aproximación lineal de Taylor y la fórmula de propagación del error de primer orden.</p>
            </div>
            <div class="datos">
                <h3>Ingresar datos</h3>
                <div class="inputs cinco">
                    <div>
                        <label>L</label>
                        <input type="number" id="L" value="1.000" step="any" />
                    </div>
                    <div>
                        <label>ΔL</label>
                        <input type="number" id="dL" value="0.002" step="any" />
                    </div>
                    <div>
                        <label>T</label>
                        <input type="number" id="T" value="2.006" step="any" />
                    </div>
                    <div>
                        <label>ΔT</label>
                        <input type="number" id="dT" value="0.004" step="any" />
                    </div>
                    <div>
                        <label>g real</label>
                        <input type="number" id="gReal" value="9.8" step="any" />
                    </div>
                </div>
                <button id="btn-ej3">Resolver ejercicio 3</button>
            </div>
            <div id="resultado3" class="resultado"></div>
        </section>

      </main>

      <footer>
          <p>Metodos Numericos — Desafío Integrador</p>
      </footer>

      <script src="/script.js"></script>
    </>
  );
});
