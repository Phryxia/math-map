# 정칙성 구조

# 개요

**정칙성 구조(regularity structure)** 는 함수가 아닌 해를 갖는 확률편미분방정식에서, 해를 점마다 정해진 기본 대상들의 합으로 국소 전개해 방정식에 뜻을 주는 틀이다. 한 줄로 쌓이는 모래 더미의 높이 $h(t,x)$ 를 시공간 백색잡음 $\xi$ 로 흔드는 KPZ(Kardar–Parisi–Zhang) 방정식은 다음과 같다.

$$
\partial_th=\partial_x^2h+(\partial_xh)^2+\xi
$$

이 방정식에서는 $h$ 가 $x$ 에 대해 미분가능하지 않아 $(\partial_xh)^2$ 을 계산할 수 없다. 정칙성 구조는 $h$ 를 Taylor 다항식 대신 잡음으로 만든 대상들로 전개하고, 잡음을 매끄럽게 한 방정식에서 발산하는 상수를 빼 극한의 해를 얻는다.

# 직관

$\xi_\varepsilon$ 을 백색잡음 $\xi$ 를 폭 $\varepsilon$ 으로 매끄럽게 한 것이라 하고, 다음 매끄러운 방정식을 푼다.

$$
\partial_th_\varepsilon=\partial_x^2h_\varepsilon+(\partial_xh_\varepsilon)^2+\xi_\varepsilon
$$

비선형항 $(\partial_xh_\varepsilon)^2$ 을 빼고 푼 해를 $\Psi_\varepsilon$ 이라 하자. $\Psi_\varepsilon$ 은 잡음 $\xi_\varepsilon$ 이 든 [열방정식](heat-equation.md)의 해이고, $h_\varepsilon$ 의 가장 거친 부분이다. $\Psi_\varepsilon$ 은 $\varepsilon\to 0$ 에서 지수가 1/2 보다 조금 작은 [Hölder 공간](holder-spaces.md)의 함수로 수렴하지만 미분가능한 함수로는 수렴하지 않는다.

지수 1/2 짜리 함수의 기울기는 폭 $\varepsilon$ 에서 대략 $\varepsilon^{1/2}/\varepsilon=\varepsilon^{-1/2}$ 이다. 그래서 $\partial_x\Psi_\varepsilon$ 의 제곱의 기댓값은 $\varepsilon$ 에 반비례해 커진다. 그래서 $(\partial_xh_\varepsilon)^2$ 은 $\varepsilon\to 0$ 에서 무한대로 가고 $h_\varepsilon$ 은 수렴하지 않는다. 발산한 것은 기댓값이므로, 방정식에서 그 기댓값 $C_\varepsilon$ 을 뺀다.

$$
\partial_th_\varepsilon=\partial_x^2h_\varepsilon+(\partial_xh_\varepsilon)^2-C_\varepsilon+\xi_\varepsilon
$$

이 방정식의 해는 $\varepsilon\to 0$ 에서 수렴한다.[^1] 수렴을 보이려면 $h_\varepsilon$ 을 $\varepsilon$ 에 무관한 크기로 재야 한다. 매끄러운 함수는 점 $x$ 근처에서 $h(y)\approx h(x)+h'(x)(y-x)$ 로 적히고, 정칙성 구조는 $y-x$ 자리에 $\Psi$ 의 증분 $\Psi(y)-\Psi(x)$ 와 그것으로 만든 대상들을 놓는다. 이 대상들에서 $\varepsilon$ 이 들어가는 발산은 앞의 $C_\varepsilon$ 하나로 모인다.

# 정의

$\mathbb R^d$ 위의 분포를 다룬다. 포물형 방정식에서는 시간 방향의 거리를 공간 거리의 제곱으로 센다. $\varphi$ 는 단위 공 안에 받침을 둔 매끄러운 시험함수이고, $\varphi_x^\lambda$ 는 $\varphi$ 를 점 $x$ 로 옮기고 폭 $\lambda$ 로 줄여 적분이 그대로이게 한 것이다.

## 정칙성 구조

**정칙성 구조** 는 세 자료 $(A,T,G)$ 이다.

- $A\subset\mathbb R$ 은 아래로 유계이고 유계 구간마다 원소가 유한 개인 지수의 집합이다.
- $T=\bigoplus_{\alpha\in A}T_\alpha$ 는 차수 붙은 벡터공간이고, 각 $T_\alpha$ 는 [Banach 공간](banach-spaces.md)이다.
- $G$ 는 $T$ 위의 선형사상의 군이다. $\Gamma\in G$ 와 $\tau\in T_\alpha$ 에 대해 $\Gamma\tau-\tau$ 는 $\beta\lt\alpha$ 인 $T_\beta$ 들의 합에 속한다.

다항식 구조에서는 $T_k$ 가 $k$ 차 단항식 $X^k$ 로 생성되고, $G$ 는 $X\mapsto X+a$ 로 단항식을 옮기는 사상들이다. $(X+a)^k-X^k$ 는 차수가 $k$ 보다 낮은 항뿐이므로 세 조건을 만족한다.

## 모형

**모형(model)** 은 점마다 주는 선형사상 $\Pi_x:T\to\mathcal S'(\mathbb R^d)$ 와 점의 쌍마다 주는 $\Gamma_{xy}\in G$ 로 이루어지고, $\Pi_y=\Pi_x\Gamma_{xy}$ 와 $\Gamma_{xy}\Gamma_{yz}=\Gamma_{xz}$ 를 만족한다. $\tau\in T_\alpha$ 이면 다음 크기 조건을 둔다.

$$
\vert\langle\Pi_x\tau,\varphi_x^\lambda\rangle\vert\lesssim\lambda^\alpha
$$

$\Pi_x\tau$ 는 점 $x$ 근처에서 $\tau$ 가 실제로 가리키는 분포이고, 위 조건은 그 분포가 $x$ 근처에서 차수 $\alpha$ 만큼 작다는 뜻이다. 다항식 구조에서는 $\Pi_xX^k$ 가 함수 $y\mapsto(y-x)^k$ 이고, 이것은 $x$ 근처에서 $\lambda^k$ 크기다. KPZ 방정식에서는 $T$ 에 $\Psi$ 와 $(\partial_x\Psi)^2$ 같은 기호를 더하고, $\Pi_x$ 가 그 기호를 점 $x$ 를 기준으로 잰 잡음의 함수에 보낸다.

## 모형화된 분포

$\gamma\gt 0$ 이라 하자. 함수 $f:\mathbb R^d\to\bigoplus_{\alpha\lt\gamma}T_\alpha$ 가 모든 $\beta\lt\gamma$ 에 대해 다음을 만족하면 **모형화된 분포(modelled distribution)** 라 하고 그 공간을 $\mathcal D^\gamma$ 로 쓴다.

$$
\Vert f(x)-\Gamma_{xy}f(y)\Vert_\beta\lesssim\vert x-y\vert^{\gamma-\beta}
$$

$\Vert\cdot\Vert_\beta$ 는 $T_\beta$ 성분의 노름이다. 다항식 구조에서 $f(x)$ 를 $C^\gamma$ 함수 $u$ 의 $x$ 에서의 Taylor 계수 $\sum_k u^{(k)}(x)X^k/k!$ 로 두면, 위 조건은 Taylor 전개의 나머지 크기 조건과 같다.

# 성질

## 재구성 정리

$\gamma\gt 0$ 이면 모든 $f\in\mathcal D^\gamma$ 에 대해 다음을 만족하는 분포 $\mathcal Rf$ 가 하나 있다.[^2]

$$
\vert\langle\mathcal Rf-\Pi_xf(x),\varphi_x^\lambda\rangle\vert\lesssim\lambda^\gamma
$$

이 정리를 재구성 정리(reconstruction theorem)라 한다. 점마다 준 국소 전개 $\Pi_xf(x)$ 들을 하나의 분포로 붙이고, 그 분포는 $\gamma\gt 0$ 이라서 유일하다. 다항식 구조에서 $\mathcal Rf$ 는 Taylor 계수의 상수항, 곧 함수 $u$ 자신이다.

## 곱과 Schauder 추정

$\mathcal D^{\gamma_1}$ 과 $\mathcal D^{\gamma_2}$ 의 원소를 $T$ 안에서 곱하면 $\mathcal D^\gamma$ 의 원소가 된다. $\alpha_i$ 가 $i$ 번째 함수가 값을 갖는 가장 낮은 차수이면 $\gamma$ 는 다음과 같다.[^2]

$$
\gamma=\min(\gamma_1+\alpha_2,\thinspace\gamma_2+\alpha_1)
$$

한쪽 전개를 $\gamma_1$ 에서 자르면 잘린 나머지가 다른 쪽의 가장 거친 항 $\alpha_2$ 와 곱해지므로, 곱의 정확도는 $\gamma_1+\alpha_2$ 를 넘지 못한다. 반대쪽도 같다. 곱은 기호의 곱이라서 분포의 곱이 정의되지 않아도 계산된다.

열 핵과의 합성곱은 $\mathcal D^\gamma$ 를 $\mathcal D^{\gamma+2}$ 로 보낸다. 이것은 [Schauder 추정](schauder-estimates.md)의 모형화된 분포 판본이다.[^2] 곱과 이 추정으로 방정식을 $\mathcal D^\gamma$ 안의 고정점 문제로 바꾸고, 짧은 시간에서 축약 사상으로 푼다.

## 재규격화

$\xi_\varepsilon$ 으로 만든 모형은 기호의 곱을 함수의 곱으로 보내는 표준 모형이지만, $\varepsilon\to 0$ 에서 수렴하지 않는다. 재규격화군(renormalization group)이라 부르는 $T$ 위의 선형사상의 군이 모형에 작용하고, 표준 모형을 이 군의 원소 $M_\varepsilon$ 으로 옮긴 모형은 수렴한다.[^2] 옮긴 모형에서 재구성한 해는 처음 방정식에 상수를 더하거나 뺀 방정식의 해다. 직관 절의 $C_\varepsilon$ 이 이 상수다.

어느 원소로 옮길지는 방정식의 기호 목록에서 정해진다. 국소 아임계(locally subcritical) 방정식, 곧 작은 척도에서 비선형항이 선형항보다 덜 거친 방정식이면 이 옮김을 일반적으로 정하고 수렴을 보일 수 있다.[^3]

# 활용

- KPZ 방정식. [KPZ 보편성류](kpz-universality.md)의 KPZ 방정식에서 위 재규격화로 얻은 해는 Cole–Hopf 변환(Cole–Hopf transform)으로 정의한 해와 같다.[^1] 이 해는 확률 열방정식의 해의 로그로 쓰지 않고 방정식 자체로 정해진다.
- 3 차원 $\Phi^4$ 방정식. [확률 양자화](stochastic-quantization.md)의 동역학적 $\Phi^4_3$ 방정식은 3 차원 공간에서 해가 함수가 아니다.

$$
\partial_t\phi=\Delta\phi-\phi^3+\xi
$$

잡음을 매끄럽게 한 방정식에서 $\phi^3$ 대신 $\phi^3-C_\varepsilon\phi$ 를 쓰면 해가 수렴한다.[^2] $C_\varepsilon$ 은 $\varepsilon^{-1}$ 로 발산하는 부분과 $\log\varepsilon$ 으로 발산하는 부분의 합이다.
- [거친 경로](rough-paths.md)와의 관계. 변수가 시간 하나이고 기호가 경로의 증분과 2단 반복 적분인 정칙성 구조에서, 모형은 거친 경로 $(X,\mathbb X)$ 이고 거친 미분방정식의 해의 국소 전개가 모형화된 분포다.[^2]

[^1]: M. Hairer, "Solving the KPZ equation", *Annals of Mathematics* 178 (2013), 559–664.

[^2]: M. Hairer, "A theory of regularity structures", *Inventiones Mathematicae* 198 (2014), 269–504.

[^3]: Y. Bruned, M. Hairer, L. Zambotti, "Algebraic renormalisation of regularity structures", *Inventiones Mathematicae* 215 (2019), 1039–1156. 수렴은 A. Chandra, M. Hairer, "An analytic BPHZ theorem for regularity structures", arXiv:1612.08138 (2016).

# 연관 문서

## 선수지식

- [거친 경로](rough-paths.md)
- [KPZ 보편성류](kpz-universality.md)

## 더 알아보기

- [확률 양자화](stochastic-quantization.md)

#probability #analysis
