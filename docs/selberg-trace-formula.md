# Selberg 대각합 공식

# 개요

**Selberg 대각합 공식(Selberg trace formula)** 은 쌍곡면(hyperbolic surface)의 진동수 목록과 닫힌 측지선(geodesic)의 길이 목록을 잇는 등식이다. 쌍곡면 모양의 북을 두드려 나는 소리의 진동수는 Laplace 작용소의 고윳값으로 정해진다. 그런데 $\mathrm{SL_2}(\mathbb Z)$ 에서 오는 곡면의 첫 [고윳값](eigenvalues.md)조차 수치 계산으로만 알려져 있어, 고윳값을 하나씩 식으로 쓸 수 없다. 이 공식은 고윳값을 하나씩 구하는 대신 고윳값 전체에 걸친 합을 곡면 위 닫힌 [측지선](geodesics.md)의 길이에 걸친 합으로 바꿔 계산한다.

# 직관

원 $\mathbb R/L\mathbb Z$ 에서 Laplace 고윳값은 $n\in\mathbb Z$ 마다 $(2\pi n/L)^2$ 이고, 닫힌 측지선은 원을 $m$ 바퀴 도는 길이 $mL$ 의 곡선이다. 두 자료를 잇는 등식이 [Poisson 합 공식](poisson-summation.md)이다.

$$
\begin{aligned}
\sum_{n\in\mathbb Z}h\Big(\frac{2\pi n}{L}\Big)&=L\sum_{m\in\mathbb Z}g(mL)\cr
g(u)&=\frac1{2\pi}\int h(r)e^{-iru}\thinspace dr
\end{aligned}
$$

$g$ 는 $h$ 의 Fourier 변환이다. 첫 식의 왼쪽은 고윳값의 제곱근 $2\pi n/L$ 에 대한 합이고 오른쪽은 길이에 대한 합이다. 오른쪽에서 $m=0$ 인 항 $Lg(0)$ 은 원의 길이 $L$ 만으로 정해지고, $m\ne 0$ 인 항은 원을 $m$ 바퀴 도는 곡선의 길이 $mL$ 에서 $g$ 를 잰 값에 무게 $L$ 을 곱한 것이다.

[곡률](curvature.md)이 $-1$ 인 곡면에서도 같은 꼴의 등식이 성립한다. 원의 길이 자리에 곡면의 넓이가 오고, 원을 감는 곡선 자리에 곡면 위의 닫힌 측지선이 온다. 달라지는 것은 무게다. 가까이 붙어 출발한 측지선들이 지수적으로 벌어지므로, 길이 $\ell$ 인 측지선을 $k$ 바퀴 도는 항의 무게가 $L$ 대신 $\ell/(2\sinh(k\ell/2))$ 이 되어 긴 측지선일수록 작다.

# 정의

## 쌍곡 곡면과 Laplace 작용소

$\Gamma\subset\mathrm{PSL_2}(\mathbb R)$ 는 유한 공부피 이산군, $X=\Gamma\backslash\mathbb H$ 는 상반평면의 쌍곡 [Riemann 계량](riemannian-metrics.md)을 물려받은 쌍곡 곡면, $\Delta=-y^2(\partial_x^2+\partial_y^2)$ 는 Laplace 작용소다. 이산 스펙트럼의 고유함수가 [Maass 형식](maass-forms.md)이고, 그 고윳값을 $\lambda_j=1/4+r_j^2$ 로 쓴다. $\Gamma=\mathrm{PSL_2}(\mathbb Z)$ 이면 $X$ 의 넓이는 $\pi/3$ 이고, 상수함수 다음의 첫 고윳값은 $r_1\approx 9.533$, $\lambda_1\approx 91.14$ 다.

검사함수 $h(r)$ 는 띠 $\vert\mathrm{Im}\thinspace r\vert\le 1/2+\delta$ 에서 정칙이고 $h(r)=O((1+\vert r\vert)^{-2-\delta})$ 인 짝함수다. $g$ 는 직관 절과 같이 $h$ 의 [Fourier 변환](fourier-transform.md)이다. $h(r)=e^{-tr^2}$ $(t\gt 0)$ 은 검사함수이고 $g(u)=(4\pi t)^{-1/2}e^{-u^2/(4t)}$ 다.

## 쌍곡 공액류와 닫힌 측지선

$\Gamma$ 의 원소는 대각합으로 분류된다. $\vert\mathrm{tr}\thinspace\gamma\vert\gt 2$ 인 쌍곡 원소는 $\mathbb H$ 위에서 한 측지선을 따라 평행이동하고, 이동거리 $\ell_\gamma$ 가

$$
2\cosh\frac{\ell_\gamma}2=\vert\mathrm{tr}\thinspace\gamma\vert
$$

로 정해진다. 몫 곡면에서 이 측지선은 닫힌 고리가 되므로 쌍곡 공액류가 닫힌 측지선에 대응하고, 원시 측지선을 $k$ 바퀴 도는 것이 $\gamma^k$ 에 대응한다. 원시 공액류의 집합을 $\lbrace\gamma\rbrace_{\mathrm{prim}}$ 로 쓴다. 다음 $\gamma$ 는 대각합이 $3$ 이므로 쌍곡 원소다.

$$
\gamma=\begin{pmatrix}2&1\cr 1&1\end{pmatrix}\in\mathrm{SL_2}(\mathbb Z)
$$

$2\cosh(\ell_\gamma/2)=3$ 을 풀면 $e^{\ell_\gamma/2}=(3+\sqrt5)/2$ 이므로 $\ell_\gamma\approx 2\times 0.9624=1.925$ 다.

## 콤팩트 곡면의 공식

$X$ 가 콤팩트이고 $\Gamma$ 에 타원 원소가 없으면

$$
\begin{aligned}
\sum_{j\ge0}h(r_j)&=\frac{\mathrm{vol}(X)}{4\pi}\int_{-\infty}^{\infty}h(r)\thinspace r\tanh(\pi r)\thinspace dr\cr
&\quad+\sum_{\lbrace\gamma\rbrace_{\mathrm{prim}}}\sum_{k=1}^{\infty}\frac{\ell_\gamma}{2\sinh(k\ell_\gamma/2)}\thinspace g(k\ell_\gamma)
\end{aligned}
$$

다[^1]. 첫 항은 항등원의 기여, 둘째 항은 원시 닫힌 측지선 $\gamma$ 와 그 반복의 기여다. 앞 절의 $\ell_\gamma\approx 1.925$ 인 측지선의 $k=1$ 항은 $\sinh(\ell_\gamma/2)=\sqrt5/2$ 이므로 무게가 $\ell_\gamma/\sqrt5\approx 0.861$ 이다. 원의 Poisson 합 공식에서 같은 자리의 무게는 $L$ 이었다.

## 첨점이 있는 경우

$\Gamma=\Gamma_0(N)$ 처럼 첨점이 있으면 왼쪽에서 연속 스펙트럼의 기여를 빼고 오른쪽에 포물 원소와 산란 [행렬](matrices.md)의 항을 더한다.

$$
\sum_jh(r_j)-\frac1{4\pi}\int h(r)\frac{\varphi'}{\varphi}\Big(\tfrac12+ir\Big)dr
=\text{(항등)}+\text{(쌍곡)}+\text{(타원)}+\text{(포물)}
$$

$\varphi$ 는 [Eisenstein 급수](eisenstein-series.md)의 산란 [행렬식](determinants.md)이고 $\mathrm{SL_2}(\mathbb Z)$ 에서는 $\varphi(s)=\xi(2s-1)/\xi(2s)$ 다. [Riemann zeta 함수](riemann-zeta.md)가 공식 안에 직접 나타나는 자리이고, 정규화하면 $h(0)\varphi(1/2)/4$ 항이 함께 들어온다.

## Selberg zeta 함수

$\mathrm{Re}(s)\gt 1$ 에서 원시 닫힌 측지선 전체에 대해

$$
Z(s)=\prod_{\lbrace\gamma\rbrace_{\mathrm{prim}}}\prod_{n=0}^{\infty}\big(1-e^{-(s+n)\ell_\gamma}\big)
$$

로 정의한다. 측지선이 소수의 자리를, $\ell_\gamma$ 가 $\log p$ 의 자리를 차지한 Euler 곱이다. 대각합 공식은 $Z$ 가 $\mathbb C$ 전체로 [해석적 연속](analytic-continuation.md)되고 함수방정식을 가짐을 준다.

# 성질

## 자기동형 핵의 대각합

증명의 요지. 점 쌍 불변 핵 $k(z,w)$ 에서 자기동형 핵

$$
K(z,w)=\sum_{\gamma\in\Gamma}k(z,\gamma w)
$$

를 만들고 $\int_{\Gamma\backslash\mathbb H}K(z,z)\thinspace d\mu$ 를 두 방식으로 계산한다. $K$ 를 Laplace 고유함수로 전개하면 $\sum_jh(r_j)$ 가 나오고, $h$ 는 $k$ 의 Harish-Chandra 변환이다. $\Gamma$ 의 원소를 공액류로 묶어 류마다 기여를 계산하면 기하 쪽 항이 나온다.

항등원이 부피 항, 쌍곡 원소가 측지선 항, 타원 원소가 유한 위수의 기여, 포물 원소가 첨점의 기여를 준다. 같은 양의 두 표현이므로 등식이 성립한다. $\square$

## Weyl 법칙

[Weyl 법칙](weyl-law.md)이 이 공식에서 나온다. $h$ 를 $[0,T]$ 의 특성함수에 가깝게 잡으면 콤팩트 곡면에서 고윳값 계수함수

$$
\char35{}\lbrace j:\ r_j\le T\rbrace=\frac{\mathrm{vol}(X)}{4\pi}T^2+O(T\log T)
$$

가 나온다. 주항은 넓이에만 의존한다. $\Gamma_0(N)$ 같은 합동부분군(congruence subgroup)에서는 연속 스펙트럼의 기여가 $O(T\log T)$ 이므로 이산 스펙트럼이 주항을 차지하고, Maass 형식이 무한히 많다는 것이 이렇게 증명된다.

Phillips–Sarnak 추측(Phillips–Sarnak conjecture)은 첨점이 있는 일반적인 격자를 [Teichmüller 공간](teichmuller-space.md)에서 변형하면 이산 스펙트럼의 고윳값이 대부분 산란 행렬의 극점으로 바뀌어 사라진다는 추측이다.

## 소측지선 정리

$h$ 를 반대로 잡아 기하 쪽을 세면

$$
\char35{}\lbrace\text{원시 닫힌 측지선}:\ \ell_\gamma\le L\rbrace\ \sim\ \frac{e^L}{L}
$$

를 얻는다. [소수 정리](prime-number-theorem.md) $\pi(x)\sim x/\log x$ 에 $x=e^L$ 을 넣은 꼴이며 증명 구조도 같다. $Z(s)$ 의 $s=1$ 에서의 단순 영점이 소수 정리의 $\zeta(s)$ 극점에 대응한다.

## Selberg zeta 의 영점

$Z(s)$ 의 자명하지 않은 영점은 $s=1/2\pm ir_j$ 에 있다. $\lambda_j\ge0$ 이므로 $r_j$ 는 [실수](real-numbers.md)이거나 $\vert\mathrm{Im}\thinspace r_j\vert\le 1/2$ 인 순허수이고, 따라서

$$
\lambda_j\ge\tfrac14\ \Longrightarrow\ Z(s)\ \text{의 영점이 }\mathrm{Re}(s)=\tfrac12\ \text{위에 있다}
$$

이 함의가 [Riemann 가설](riemann-hypothesis.md)의 Selberg zeta 판본이다. $1/4$ 보다 작은 고윳값은 유한 개뿐이므로, 실축의 $[0,1]$ 위에 놓이는 예외 영점도 유한 개다. 영점이 [자기수반 작용소](unbounded-operators.md)의 스펙트럼에서 오므로, Hilbert–Pólya 가 $\zeta$ 에 대해 바라던 구조가 $Z$ 에서는 성립한다.

Selberg 1/4 추측(Selberg's eigenvalue conjecture)은 합동부분군의 곡면에서 $\lambda_1\ge 1/4$ 라는 추측이다[^2]. Kim–Sarnak 의 한계는 $\lambda_1\ge 975/4096\approx0.238$ 이다[^3]. 이 추측은 Ramanujan 추측(Ramanujan conjecture)의 무한 자리 판본이다.

## 길이 스펙트럼과 동일스펙트럼

공식은 Laplace 스펙트럼과 길이 스펙트럼이 서로를 결정함을 뜻한다. 그러나 어느 쪽도 곡면의 등거리류를 결정하지 못한다. Vignéras 와 Sunada 가 [등스펙트럼](isospectral-manifolds.md)이면서 등거리가 아닌 쌍곡 곡면을 만들었고, Gordon–Webb–Wolpert 가 평면 영역에서 같은 예를 만들었다.

# 활용

## Maass 형식의 계산

Weyl 법칙은 고윳값의 개수를 주지만 위치를 주지 않는다. 실제 계산은 Hejhal 알고리즘처럼 Fourier 계수의 정합성을 이용하고, 대각합 공식은 유한 구간의 고윳값 개수를 독립으로 계산해 그 목록이 완전한지 대조하는 데 쓰인다.

## Arthur–Selberg 대각합 공식

$\mathrm{SL_2}(\mathbb R)$ 를 일반 환원군 $G$ 로, $\Gamma\backslash\mathbb H$ 를 $G(\mathbb Q)\backslash G(\mathbb A)$ 로 바꾼 것이 Arthur–Selberg 대각합 공식이다. 기하 쪽은 궤도적분의 합, 스펙트럼 쪽은 자기동형 표현의 지표의 합이다.

$$
\sum_{\lbrace\gamma\rbrace}\mathrm{vol}\cdot O_\gamma(f)\thickspace=\thickspace\sum_\pi m(\pi)\thinspace\mathrm{tr}\thinspace\pi(f)
$$

두 군 $G,H$ 에 대해 공식을 세우고 기하 쪽을 맞추면 스펙트럼 쪽이 맞아 표현의 대응이 나온다. [Langlands 강령](langlands-program.md)의 함수성을 증명하는 주요 수단이며, 기하 쪽을 맞추는 데 필요한 등식이 [기본 보조정리](fundamental-lemma.md)다. 비콤팩트성의 발산을 잘라 내는 Arthur 의 절단은 $\varphi'/\varphi$ 항의 일반화다.

## 양자 혼돈

분모 $\sinh(\ell_\gamma/2)$ 는 길이 $L$ 근처 측지선의 기여를 $e^{-L/2}$ 배로 줄이지만, 그런 측지선의 개수는 $e^L/L$ 로 늘어서 무게의 합은 $e^{L/2}$ 규모로 커진다. 그래서 기하 쪽이 수렴하려면 $g(u)$ 가 $e^{-\vert u\vert/2}$ 보다 빨리 줄어야 하고, 이것이 검사함수 $h$ 에 띠 $\vert\mathrm{Im}\thinspace r\vert\le 1/2+\delta$ 에서의 정칙성을 요구하는 이유다.

측지선 흐름이 혼돈적인 계의 고윳값 간격은 랜덤 행렬의 GOE(Gaussian orthogonal ensemble) 통계를 따르리라 예상되지만, 산술 곡면의 고윳값은 수치 계산에서 Poisson 통계를 보인다. 원인은 Hecke 대칭에서 오는 측지선 길이의 큰 중복도다. Riemann zeta 영점의 간격이 GUE(Gaussian unitary ensemble)를 따른다는 Montgomery–Odlyzko 관측과 대비된다.

[^1]: A. Selberg, *Harmonic analysis and discontinuous groups in weakly symmetric Riemannian spaces*, J. Indian Math. Soc. **20** (1956). 표준 서술은 H. Iwaniec, *Spectral Methods of Automorphic Forms* (2판) 10–11장. 일반화는 J. Arthur, *An introduction to the trace formula* (Clay Math. Proc. 4, 2005).
[^2]: A. Selberg, "On the estimation of Fourier coefficients of modular forms", Proceedings of Symposia in Pure Mathematics VIII (1965), 1–15. λ₁ ≥ 1/4 추측의 원 진술이다.
[^3]: H. Kim, "Functoriality for the exterior square of GL(4) and the symmetric fourth of GL(2)", Journal of the AMS 16 (2003), 139–183. 975/4096 한계는 H. Kim 과 P. Sarnak 의 부록 2 에 있다.

# 연관 문서

## 선수지식

- [Eisenstein 급수](eisenstein-series.md)
- [Maass 형식](maass-forms.md)
- [Riemann 계량](riemannian-metrics.md)

## 더 알아보기

- [기본 보조정리](fundamental-lemma.md)
- [Jacquet–Langlands 대응](jacquet-langlands.md)

#number_theory #analysis #differential_geometry #theorem
