# Riemann–Stieltjes 적분

# 개요

**Riemann–Stieltjes 적분(Riemann–Stieltjes integral)** 은 분할의 구간 길이 $x_i-x_{i-1}$ 대신 적분자 $g$ 의 증분 $g(x_i)-g(x_{i-1})$ 로 무게를 주는 적분이다. 동전 앞면이면 $0$ 을, 뒷면이면 $\lbrack 0,1\rbrack$ 에서 고르게 뽑은 수를 얻을 때 얻는 값의 평균은, 점 $0$ 에 확률 $1/2$ 이 몰려 있어 밀도함수의 적분으로 적을 수 없다. 이 적분은 밀도 대신 분포함수의 증분으로 조각마다 무게를 주어 이런 평균도 적분 하나로 적는다.

# 직관

동전을 던져 앞면이면 $0$ 을 얻고, 뒷면이면 $\lbrack 0,1\rbrack$ 에서 고르게 뽑은 수를 얻는다. 얻는 값 $X$ 의 평균을 구한다. [확률밀도](probability-density.md)로 계산하려면 $\int_0^1 x\rho(x)\thinspace dx$ 를 써야 하는데, 질량 $1/2$ 이 점 $0$ 에 쌓여 있어 그 점의 밀도가 유한한 값이 아니다.

밀도가 없으니 이 적분이 써지지 않는다. 한편 $X$ 는 값을 셀 수 있는 개수만 갖지 않으므로, 값 $x_k$ 와 확률 $p_k$ 의 곱을 모두 더한 합으로도 쓸 수 없다.

밀도 대신 분포함수를 쓴다. $F(x)=P(X\le x)$ 는 $x\lt 0$ 에서 $0$ , $\lbrack 0,1\rbrack$ 에서 $1/2+x/2$ , $x\gt 1$ 에서 $1$ 이다. 구간 $(u,v\rbrack$ 에 담긴 질량은 밀도를 거치지 않고 $F(v)-F(u)$ 로 바로 읽힌다.

구간 $\lbrack -1,1\rbrack$ 을 $-1=x_0\lt x_1\lt\cdots\lt x_n=1$ 로 자르고, 조각마다 그 안의 값 하나 $\xi_i$ 에 그 조각의 질량 $F(x_i)-F(x_{i-1})$ 을 곱해 다음 합을 만든다.

$$
\sum\xi_i\thinspace\lbrack F(x_i)-F(x_{i-1})\rbrack
$$

합은 $i=1$ 부터 $n$ 까지 걸친다. 점 $0$ 을 담은 조각의 질량에는 점 $0$ 의 질량 $1/2$ 이 들어 있다. 조각을 잘게 하면 그 조각의 $\xi$ 가 $0$ 으로 가므로 그 항은 $0$ 으로 간다. $0$ 의 왼쪽 조각은 질량이 $0$ 이고 오른쪽 조각은 $F$ 의 증분이 $(x_i-x_{i-1})/2$ 이므로 합이 $\int_0^1 (x/2)\thinspace dx=1/4$ 로 간다. 평균은 $1/4$ 다.

구간의 길이를 쓰지 않고 $F$ 의 증분을 쓴 이 합의 극한을 $\int_{-1}^1 x\thinspace dF(x)$ 로 쓰고, Riemann–Stieltjes 적분이라 한다.

# 정의

$f$ 와 $g$ 를 $\lbrack a,b\rbrack$ 에서 정의된 실함수라 하자. 분할 $P:a=x_0\lt x_1\lt\cdots\lt x_n=b$ 와 표본점 $\xi_i\in\lbrack x_{i-1},x_i\rbrack$ 에 대해 다음 합을 **Riemann–Stieltjes 합(Riemann–Stieltjes sum)** 이라 한다.

$$
S(f,g,P,\xi)=\sum f(\xi_i)\thinspace\lbrack g(x_i)-g(x_{i-1})\rbrack
$$

합은 $i=1$ 부터 $n$ 까지 걸친다. 분할의 세분 $\Vert P\Vert=\max_i(x_i-x_{i-1})$ 이 $0$ 으로 갈 때 표본점의 선택과 무관하게 $S(f,g,P,\xi)$ 가 극한 $I$ 로 수렴하면, $f$ 가 $g$ 에 대해 Riemann–Stieltjes 적분 가능하다고 하고 다음 식으로 쓴다.

$$
\int_a^b f\thinspace dg=I
$$

$f$ 를 피적분함수(integrand), $g$ 를 **적분자(integrator)** 라 한다. $g(x)=x$ 이면 정의가 [Riemann 적분](riemann-integral.md)의 정의와 글자까지 같다. 직관 절의 분포함수 $F$ 와 $f(x)=x$ 에서는 $\int_{-1}^1 x\thinspace dF=1/4$ 다. $g=\mathbf 1_{\lbrack 0,1\rbrack}$ 이고 $f$ 가 $\lbrack -1,1\rbrack$ 에서 연속이면, $0$ 을 지나는 조각 하나만 증분이 $1$ 이므로 합이 $f(\xi)$ 하나이고 $\int_{-1}^1 f\thinspace dg=f(0)$ 이다.

적분자가 증가함수일 때는 상합(upper sum)과 하합(lower sum)으로 정의해도 된다. 조각마다 $f$ 의 상한을 쓰면 다음 상합이 나오고, 상한 대신 하한을 쓰면 하합 $\underline{S}(f,g,P)$ 가 나온다. 분할을 바꿔 가며 잡은 상합의 하한과 하합의 상한이 일치하는 것을 적분 가능으로 삼는다.

$$
\overline{S}(f,g,P)=\sum\Big(\sup_{\lbrack x_{i-1},x_i\rbrack}f\Big)\lbrack g(x_i)-g(x_{i-1})\rbrack
$$

합은 $i=1$ 부터 $n$ 까지 걸친다.

# 성질

## 존재 정리

$f$ 가 $\lbrack a,b\rbrack$ 에서 연속이고 $g$ 가 [유계변동](bounded-variation.md)이면 $\int_a^b f\thinspace dg$ 가 존재하고 다음 부등식이 성립한다[^1].

$$
\Big\vert\int_a^b f\thinspace dg\Big\vert\le\Big(\sup_{\lbrack a,b\rbrack}\vert f\vert\Big)V_a^b(g)
$$

증명은 분할 $P$ 를 세분해 $Q$ 를 얻는 데서 시작한다. 쪼개진 조각 안에서 $f$ 의 값이 $\xi$ 의 선택에 따라 바뀌는 폭은 진동(oscillation) $\omega(f;\Vert P\Vert)$ 이하다. 각 조각의 기여 차이에 $g$ 의 증분의 절댓값을 곱해 더하면 다음 부등식이 나온다.

$$
\vert S(f,g,P,\xi)-S(f,g,Q,\eta)\vert\le\omega(f;\Vert P\Vert)\thinspace V_a^b(g)
$$

$f$ 가 콤팩트 구간에서 연속이므로 [균등연속](uniform-continuity.md)이고 $\omega(f;\delta)\to 0$ 이다. 따라서 Riemann–Stieltjes 합이 Cauchy 조건을 만족하고 극한이 존재한다. ∎

유계변동은 적분자 쪽의 조건으로 최선에 가깝다. $g$ 가 유계변동이 아니면 [연속함수](continuity.md) $f$ 를 잡아 $S(f,g,P,\xi)$ 를 발산시킬 수 있다.

## 선형성

적분은 $f$ 에 대해서도 $g$ 에 대해서도 선형이다. $g$ 쪽으로 쓰면 다음 등식이다.

$$
\int_a^b f\thinspace d(\alpha g_1+\beta g_2)=\alpha\int_a^b f\thinspace dg_1+\beta\int_a^b f\thinspace dg_2
$$

적분 구간에 대한 가법성은 $g$ 가 쪼갠 점에서 뛰지 않을 때만 곧바로 성립한다. $g$ 가 $c\in(a,b)$ 에서 뛰면 $\int_a^b$ 가 존재해도 $\int_a^c$ 와 $\int_c^b$ 가 따로는 존재하지 않을 수 있다.

## 부분적분

$\int_a^b f\thinspace dg$ 가 존재하면 $\int_a^b g\thinspace df$ 도 존재하고 다음 등식이 성립한다.

$$
\int_a^b f\thinspace dg+\int_a^b g\thinspace df=f(b)g(b)-f(a)g(a)
$$

증명은 $S(f,g,P,\xi)$ 의 항 $f(\xi_i)g(x_i)-f(\xi_i)g(x_{i-1})$ 을 $\xi$ 를 분할점으로 삼아 묶어 다시 쓰는 데서 시작한다. 그러면 합이 다음 값이 된다.

$$
f(b)g(b)-f(a)g(a)-S(g,f,P',\xi')
$$

여기서 $P'$ 는 $\xi_i$ 들로 된 분할이고 $\Vert P'\Vert\le 2\Vert P\Vert$ 다. 한쪽 극한이 있으면 다른 쪽도 같은 극한을 갖는다. ∎

이 식은 $f$ 와 $g$ 의 역할이 바뀌어도 성립한다. 두 함수 중 하나가 연속이고 다른 하나가 유계변동이면 양쪽 적분이 모두 존재한다.

## 적분자에 따른 환원

| 적분자 g | 적분값 |
| --- | --- |
| $g(x)=x$ | Riemann 적분 $\int_a^b f(x)\thinspace dx$ |
| $g$ 가 $C^1$ | $\int_a^b f(x)g'(x)\thinspace dx$ |
| $g$ 가 $c$ 에서 뜀 $J=g(c^+)-g(c^-)$ | 그 점의 기여가 $f(c)J$ |
| $g$ 가 계단함수, 뜀 $J_k$ 가 $c_k$ 에 | $f(c_k)J_k$ 를 모두 더한 값 |

$g$ 가 $C^1$ 인 경우는 [평균값 정리](mean-value-theorem.md)에서 나오는 다음 식을 대입해 얻는다.

$$
g(x_i)-g(x_{i-1})=g'(\eta_i)(x_i-x_{i-1})
$$

일반적인 유계변동 $g$ 는 Lebesgue 분해(Lebesgue decomposition)로 절대연속 부분과 뜀 부분과 특이 부분으로 갈라지고, 앞의 둘이 표의 두 꼴을 준다.

## 공통 불연속점에서 생기는 실패

$f$ 와 $g$ 가 같은 점에서 불연속이면 적분이 존재하지 않을 수 있다. $c\in(a,b)$ 에 대해 $f=g=\mathbf 1_{\lbrack c,b\rbrack}$ 로 두면, $c$ 가 속한 조각에서 표본점을 $c$ 보다 작게 잡으면 그 항이 $0$ 이고 $c$ 이상으로 잡으면 $1$ 이다. 분할을 잘게 해도 두 값이 갈려 극한이 없다.

## Lebesgue–Stieltjes 측도와 맺는 대응

$g$ 가 증가하고 우연속(right-continuous)이면 $\mu_g((u,v\rbrack)=g(v)-g(u)$ 로 정해지는 Borel [측도](measure.md)가 유일하게 있고, 이것을 Lebesgue–Stieltjes 측도(Lebesgue–Stieltjes measure)라 한다. $f$ 가 연속이면 두 적분이 다음 등식처럼 일치한다[^2].

$$
\int_a^b f\thinspace dg=\int_{(a,b\rbrack}f\thinspace d\mu_g
$$

일반적인 유계변동 $g$ 에는 전변동(total variation)이 유한한 [부호 측도](signed-measures.md)가 대응한다. 그 측도의 Jordan 분해(Jordan decomposition)는 $g$ 를 증가함수 둘의 차로 쓴 분해와 같다. 측도 쪽으로 옮기면 [Lebesgue 적분](lebesgue-integral.md)의 수렴 정리를 쓸 수 있고, 불연속인 $f$ 도 다룰 수 있다.

# 활용

- [확률변수](random-variables.md) $X$ 의 분포함수를 $F$ 라 하면 $\mathbb E\lbrack h(X)\rbrack=\int h\thinspace dF$ 다. 이산 분포와 연속 분포와 그 섞음을 한 식으로 쓰는 것이 이 표기다. 적률생성함수(moment generating function)와 특성함수(characteristic function)의 정의도 같은 꼴이다.
- $C\lbrack a,b\rbrack$ 위의 유계 선형범함수는 모두 $\Lambda(f)=\int_a^b f\thinspace dg$ 꼴이고, $g$ 를 정규화된 유계변동 함수로 잡으면 유일하다. 이 대응이 연속함수 공간의 쌍대공간을 기술한다[^2].
- 수열 $(a_n)$ 에서 $n\le t$ 인 항을 모두 더한 부분합을 $A(t)$ 라 하면, $n\le x$ 인 $n$ 에 걸친 $a_nf(n)$ 의 합이 $\int_{1^-}^{x}f\thinspace dA$ 이다. [부분적분](integration-by-parts.md)으로 이 값이 $A(x)f(x)$ 에서 $\int_1^x A(t)f'(t)\thinspace dt$ 를 뺀 값이 된다. [Dirichlet 급수](dirichlet-series.md)를 적분으로 바꾸는 Abel 합산(Abel summation)이 이 계산이다.
- 곡선 $t\mapsto(x(t),y(t))$ 를 따라가는 일은 $\int F_1\thinspace dx+\int F_2\thinspace dy$ 로 쓰이고, 두 좌표함수가 유계변동이면 이 적분이 정의된다.
- [Brown 운동](brownian-motion.md)의 경로는 1차변동(first variation)이 거의 확실하게 무한이므로 유계변동이 아니다. 따라서 $\int f\thinspace dB$ 를 경로마다 Riemann–Stieltjes 적분으로 정의할 수 없고, [Itô 적분](ito-integral.md)이 그 역할을 대신한다. 표본점을 조각의 왼쪽 끝으로 고정하는 것이 Itô 적분의 정의이고, 위의 표본점 무관성이 깨지는 것이 두 적분의 차이다.

[^1]: T. M. Apostol, *Mathematical Analysis*, 2nd ed., Chapter 7 (The Riemann–Stieltjes Integral) — 적분의 정의, 부분적분, 적분자가 유계변동일 때의 존재 정리, 환원 공식.

[^2]: F. Riesz, B. Sz.-Nagy, *Functional Analysis*, Chapter 3 — Lebesgue–Stieltjes 측도와 맺는 대응, 연속함수 공간의 쌍대성.

# 연관 문서

## 선수지식

- [유계변동 함수](bounded-variation.md)

## 더 알아보기

- [Itô 적분](ito-integral.md)

#measure_theory #analysis #probability #functional_analysis
