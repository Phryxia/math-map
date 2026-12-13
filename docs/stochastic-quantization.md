# 확률 양자화

# 개요

**확률 양자화(stochastic quantization)** 는 장(field)의 배치 위에 주어진 확률측도를, 그 측도를 불변측도로 갖는 확률편미분방정식의 긴 시간 행동으로 만들고 조사하는 방법이다. 평면의 격자 점마다 실수 하나를 두고, 이웃한 값이 다르거나 값이 크면 확률이 작아지는 분포에서 표본을 뽑는 문제가 그 예다. 확률 양자화는 이 분포에 대한 Langevin 동역학을 세우고, 격자 간격을 $0$ 으로 보낼 때 그 방정식의 해가 수렴하도록 발산하는 상수를 빼 극한의 측도를 얻는다.

# 직관

$\mathbb R^n$ 위에서 밀도가 $e^{-V(x)}$ 에 비례하는 분포는 다음 [Langevin 동역학](langevin-dynamics.md)의 불변측도다. $W_t$ 는 $n$ 차원 Brown 운동이다.

$$
dX_t=-\nabla V(X_t)\thinspace dt+\sqrt2\thinspace dW_t
$$

$V$ 가 작은 쪽으로 미는 힘과 잡음이 맞서서, 오래 돌리면 $X_t$ 가 $V$ 가 작은 곳에 더 자주 머문다. 간격 $\varepsilon$ 인 격자 $\Lambda_\varepsilon$ 위의 함수 $\phi$ 에 대해 다음 $V$ 를 두면 $\phi$ 의 분포가 격자 위의 $\Phi^4$ 측도다.

$$
V(\phi)=\varepsilon^d\sum_{x\in\Lambda_\varepsilon}\Bigl(\tfrac12\vert\nabla_\varepsilon\phi(x)\vert^2+\tfrac12m^2\phi(x)^2+\tfrac14\phi(x)^4\Bigr)
$$

$\nabla_\varepsilon$ 는 이웃한 격자 점의 차분이다. $\varepsilon^d$ 는 격자 점 하나가 차지하는 부피라서, 합이 $\varepsilon\to 0$ 에서 적분이 된다. $V$ 를 한 점의 값 $\phi(x)$ 로 미분하면 이 부피가 그대로 남는다. $\Delta_\varepsilon$ 은 격자 위의 Laplacian 이다.

$$
\frac{\partial V}{\partial\phi(x)}=\varepsilon^d\bigl(-\Delta_\varepsilon\phi(x)+m^2\phi(x)+\phi(x)^3\bigr)
$$

시간을 $\varepsilon^{-d}$ 배 빠르게 돌려 이 인자를 지우면 Langevin 동역학은 다음 방정식이 된다. $\xi_\varepsilon$ 은 격자 위의 시공간 잡음이다.

$$
\partial_t\phi=\Delta_\varepsilon\phi-m^2\phi-\phi^3+\sqrt2\thinspace\xi_\varepsilon
$$

$\phi^3$ 을 빼고 푼 해 $\Psi_\varepsilon$ 은 Gauss 분포를 따른다. 정상 상태에서 한 점의 분산은 진동수 $k$ 마다 $1/(\vert k\vert^2+m^2)$ 을 더한 값이고, 격자는 크기가 $1/\varepsilon$ 정도까지인 진동수만 담는다. 크기가 $r$ 근처인 진동수는 $r^{d-1}$ 에 비례하는 만큼 있으므로 분산은 대략 다음 적분이다.

$$
\int_1^{1/\varepsilon}\frac{r^{d-1}}{r^2}\thinspace dr=\int_1^{1/\varepsilon}r^{d-3}\thinspace dr
$$

그래서 분산은 $d=1$ 에서 $\varepsilon\to 0$ 에 따라 수렴하지만, $d=2$ 에서는 $\log(1/\varepsilon)$ 에, $d=3$ 에서는 $1/\varepsilon$ 에 비례해 커진다. 그래서 $d\ge 2$ 에서는 $\phi^3$ 이 무한대로 가고 해가 수렴하지 않는다.

[정칙성 구조](regularity-structures.md)의 KPZ(Kardar–Parisi–Zhang) 방정식처럼 발산하는 부분을 상수로 뺀다. $C_\varepsilon$ 을 알맞게 고른 다음 방정식의 해는 $d=2,3$ 에서 $\varepsilon\to 0$ 일 때 수렴한다.

$$
\partial_t\phi=\Delta_\varepsilon\phi-m^2\phi-(\phi^3-C_\varepsilon\phi)+\sqrt2\thinspace\xi_\varepsilon
$$

# 정의

## Φ⁴ 측도

$\mathbb T^d$ 는 $d$ 차원 원환면이다. $\nu$ 는 공분산이 $(m^2-\Delta)^{-1}$ 인 $\mathbb T^d$ 위의 Gauss 측도이고, $d\ge 2$ 이면 $\nu$ 의 표본은 함수가 아닌 분포다. **$\Phi^4_d$ 측도($\Phi^4_d$ measure)** 는 형식적으로 다음과 같이 쓰는 확률측도다.

$$
\mu(d\phi)=\frac1Z\exp\Bigl(-\int_{\mathbb T^d}\bigl(\tfrac14\phi^4-\tfrac12C\phi^2\bigr)\thinspace dx\Bigr)\thinspace\nu(d\phi)
$$

$C$ 는 무한대인 상수라서 이 식은 그대로는 뜻이 없다. 직관 절의 격자 측도에서 $\varepsilon\to 0$ 으로 보낸 극한으로 정의한다.

## 확률 양자화 방정식

**확률 양자화 방정식(stochastic quantization equation)** 은 다음 방정식이다. $\xi$ 는 $\mathbb R\times\mathbb T^d$ 위의 시공간 백색잡음이다.

$$
\partial_t\phi=(\Delta-m^2)\phi-(\phi^3-\infty\cdot\phi)+\sqrt2\thinspace\xi
$$

$\infty\cdot\phi$ 는 직관 절의 $C_\varepsilon\phi$ 의 극한을 가리키는 기호다. 해는 매끄럽게 한 잡음이나 격자로 푼 해의 $\varepsilon\to 0$ 극한으로 정한다. 이 방정식을 동역학적 $\Phi^4_d$ 모형(dynamic $\Phi^4_d$ model)이라고도 한다. 방법의 이름은 Parisi 와 Wu 가 붙였다.[^1]

# 성질

## 2 차원과 Da Prato–Debussche 분해

$d=2$ 에서는 해를 $\phi=\Psi+v$ 로 가른다. $\Psi$ 는 $\phi^3$ 을 뺀 선형 방정식의 해이고, $v$ 는 다음 방정식을 푼다.

$$
\partial_tv=(\Delta-m^2)v-\bigl(v^3+3v^2\Psi+3v\thinspace{:}\Psi^2{:}+{:}\Psi^3{:}\bigr)
$$

${:}\Psi^k{:}$ 는 $\Psi^k$ 에서 기댓값으로 발산하는 항을 뺀 Wick 거듭제곱(Wick power)이고, 분포로서 수렴한다. $v$ 는 함수이므로 이 방정식은 고전적인 방법으로 풀린다.[^2] 이 분해를 Da Prato–Debussche 분해(Da Prato–Debussche trick)라 한다.

## 3 차원

$d=3$ 에서는 $v$ 가 충분히 매끄럽지 않아 곱 $v\thinspace{:}\Psi^2{:}$ 가 정의되지 않는다. 정칙성 구조나 준제어 분포(paracontrolled distributions)로 해를 정의한다.[^3] 빼는 상수는 두 부분으로 이루어진다.

$$
C_\varepsilon=3C_\varepsilon^{(1)}-9C_\varepsilon^{(2)}
$$

$C_\varepsilon^{(1)}$ 은 한 점의 분산이라서 $1/\varepsilon$ 에 비례해 발산하고, $C_\varepsilon^{(2)}$ 는 $\log(1/\varepsilon)$ 에 비례해 발산한다. 2 차원에는 첫째 부분만 있다.

## 무한대에서 내려옴

$d=3$ 에서 해는 처음 값이 아무리 커도 시간 $t$ 가 지나면 처음 값에 무관한 상한 아래로 들어온다.[^4] 이 성질에서 해가 모든 시간에 존재하고, 시간 평균들의 극한으로 불변측도가 존재한다는 것이 나온다. 그 불변측도가 $\Phi^4_3$ 측도다.

## 차원의 한계

$\phi^3$ 의 거칠기는 차원이 오를수록 커지고, $d\lt 4$ 일 때만 정칙성 구조의 국소 아임계 조건이 성립한다. $d=4$ 에서는 격자 $\Phi^4$ 측도의 척도 극한이 Gauss 측도라는 것이 증명되었다.[^5]

# 활용

- 구성적 양자장론. $\Phi^4_3$ 측도는 Glimm 과 Jaffe 가 다른 방법으로 처음 만들었다. 확률 양자화는 같은 측도를 방정식의 불변측도로 다시 만들고, 측도의 적분 가능성 같은 성질을 방정식의 추정에서 얻는다.
- [Ising 모형](ising-model.md)의 척도 극한. 상호작용 거리가 긴 Ising 모형의 [Glauber 동역학](glauber-dynamics.md)을 임계 온도 근처에서 척도를 맞추면 $d=2$ 의 확률 양자화 방정식으로 수렴한다.[^6]

[^1]: G. Parisi, Y.-S. Wu, "Perturbation theory without gauge fixing", *Scientia Sinica* 24 (1981), 483–496.

[^2]: G. Da Prato, A. Debussche, "Strong solutions to the stochastic quantization equations", *Annals of Probability* 31 (2003), 1900–1916.

[^3]: M. Hairer, "A theory of regularity structures", *Inventiones Mathematicae* 198 (2014), 269–504. R. Catellier, K. Chouk, "Paracontrolled distributions and the 3-dimensional stochastic quantization equation", *Annals of Probability* 46 (2018).

[^4]: J.-C. Mourrat, H. Weber, "The dynamic Φ⁴₃ model comes down from infinity", *Communications in Mathematical Physics* 356 (2017), 673–753.

[^5]: M. Aizenman, H. Duminil-Copin, "Marginal triviality of the scaling limits of critical 4D Ising and φ⁴₄ models", *Annals of Mathematics* 194 (2021), 163–235.

[^6]: J.-C. Mourrat, H. Weber, "Convergence of the two-dimensional dynamic Ising–Kac model to Φ⁴₂", *Communications on Pure and Applied Mathematics* 70 (2017), 717–812.

# 연관 문서

## 선수지식

- [Langevin 동역학](langevin-dynamics.md)
- [정칙성 구조](regularity-structures.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #analysis
