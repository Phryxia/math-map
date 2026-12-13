# Gärtner–Ellis 정리

# 개요

**Gärtner–Ellis 정리(Gärtner–Ellis theorem)** 는 서로 영향을 주고받는 확률변수들의 평균이 기댓값에서 크게 벗어날 확률이 얼마나 빨리 작아지는지 주는 정리다. 맑은 날 다음 날도 맑을 확률과 비 온 날 다음 날도 비 올 확률이 모두 $0.9$ 인 마을에서, $n$ 일 가운데 맑은 날의 비율은 길게 보면 $1/2$ 이고 이것이 $0.8$ 이 될 확률은 $n$ 에 대해 지수적으로 작아진다. 날씨가 날마다 독립이 아니므로 동전 던지기의 계산을 그대로 쓸 수 없고, 이 정리는 $\log\mathbb E\lbrack e^{\lambda S_n}\rbrack$ 를 $n$ 으로 나눈 극한 하나를 계산하면 그 극한에서 감소 속도가 나온다는 것을 보인다.

# 직관

독립이고 같은 분포를 따르는 열의 대편차를 주는 Cramér 정리(Cramér's theorem)에서 상계는 [Markov 부등식](markov-inequality.md)에서 나온다. $\Lambda_n(\lambda)=\log\mathbb E\lbrack e^{\lambda S_n}\rbrack$ 으로 쓰면 임의의 $\lambda\gt 0$ 에서

$$
\begin{aligned}
\mathbb P\lbrack S_n/n\ge x\rbrack&\le e^{-n\lambda x}\mathbb E\lbrack e^{\lambda S_n}\rbrack\cr
&=\exp\Bigl(-n\bigl(\lambda x-\tfrac1n\Lambda_n(\lambda)\bigr)\Bigr)
\end{aligned}
$$

이다. 첫 줄은 $S_n\ge nx$ 일 때 $e^{\lambda S_n-\lambda nx}\ge 1$ 이므로 사건의 지시함수가 이 양 이하라는 것이고, 둘째 줄은 $\mathbb E\lbrack e^{\lambda S_n}\rbrack=e^{\Lambda_n(\lambda)}$ 를 지수 안으로 옮긴 것이다. 독립이 쓰인 자리는 $\Lambda_n(\lambda)=n\Lambda_1(\lambda)$ 한 곳이고, 이 등식은 $e^{\lambda S_n}$ 의 기댓값을 항별 기댓값의 곱으로 가르는 데서 나온다. 상관이 있으면 등식이 깨지지만, 극한

$$
\Lambda(\lambda)=\lim_{n\to\infty}\tfrac1n\Lambda_n(\lambda)
$$

가 존재하기만 하면 위 부등식의 지수가 $-n(\lambda x-\Lambda(\lambda))$ 에 수렴하므로 $\lambda$ 에 대해 최적화한 상계 $e^{-n\Lambda^\ast(x)}$ 가 그대로 남는다.

하계는 사정이 다르다. Cramér 정리의 하계는 원래 분포를 $e^{\lambda S_n}$ 으로 기울여 평균이 $x$ 인 분포를 만드는 데서 나오고, 그 $\lambda$ 는 $\Lambda'(\lambda)=x$ 의 해다. $\Lambda$ 가 $\lambda$ 에서 미분가능하지 않으면 이 방정식의 해가 없어 기울일 분포를 고를 수 없다. 그래서 극한의 존재만으로는 부족하고 $\Lambda$ 의 미분가능성을 함께 가정한다.

# 정의

## 스케일된 로그 적률생성함수

$Z_n$ 을 $\mathbb R^d$ 값 확률벡터열이라 하고, [적률생성함수](moment-generating-function.md)의 로그를 다음과 같이 스케일한다.

$$
\begin{aligned}
\Lambda_n(\lambda)&=\log\mathbb E\lbrack e^{\langle\lambda,Z_n\rangle}\rbrack\cr
\Lambda(\lambda)&=\lim_{n\to\infty}\tfrac1n\Lambda_n(\lambda)
\end{aligned}
$$

로 둔다. 극한은 $\lbrack-\infty,\infty\rbrack$ 에서 존재하는 것으로 가정한다. $\mathcal D=\lbrace\lambda:\Lambda(\lambda)\lt\infty\rbrace$ 를 $\Lambda$ 의 유효정의역(effective domain)이라 한다. 공정한 동전 $n$ 번에서 앞면의 수를 $Z_n$ 이라 하면 $\tfrac1n\Lambda_n(\lambda)=\log\bigl((1+e^\lambda)/2\bigr)$ 이 $n$ 에 무관하므로 $\Lambda(\lambda)=\log\bigl((1+e^\lambda)/2\bigr)$ 이고 $\mathcal D=\mathbb R$ 이다.

## 본질적 매끄러움

$\Lambda$ 가 다음 셋을 만족하면 **본질적 매끄러움(essential smoothness)** 을 갖는다.

- $\mathcal D$ 의 내부 $\mathcal D^\circ$ 가 비어 있지 않다.
- $\Lambda$ 가 $\mathcal D^\circ$ 에서 미분가능하다.
- $\mathcal D^\circ$ 안에서 경계로 가는 임의의 열 $\lambda_k$ 에 대해 $\vert\nabla\Lambda(\lambda_k)\vert\to\infty$ 다.

셋째 조건을 가파름(steepness)이라 한다. $\mathcal D=\mathbb R^d$ 이면 경계가 없어 자동으로 성립한다. 동전의 $\Lambda$ 는 $\mathbb R$ 전체에서 미분가능하므로 본질적으로 매끄럽다.

# 성질

## Gärtner–Ellis 정리

Gärtner–Ellis 정리는 다음이다. 모든 $\lambda\in\mathbb R^d$ 에서 극한 $\Lambda(\lambda)$ 가 존재하고, $0\in\mathcal D^\circ$ 이며 $\Lambda$ 가 본질적으로 매끄러운 하반연속 볼록함수이면, $Z_n/n$ 의 분포는 속도 $n$ 과 비율함수(rate function)

$$
\Lambda^\ast(x)=\sup_{\lambda\in\mathbb R^d}\bigl(\langle\lambda,x\rangle-\Lambda(\lambda)\bigr)
$$

로 [대편차 원리](large-deviations.md)를 만족한다.[^1]

상계는 위의 Markov 부등식 계산을 콤팩트 집합에서 유한 개의 반공간으로 덮어 얻고, $0\in\mathcal D^\circ$ 가 지수적 긴밀성(exponential tightness)을 주어 콤팩트 밖을 버린다. 이 단계에는 미분가능성이 필요하지 않다. 하계는 $\Lambda^\ast$ 의 노출점(exposed point)에서 세운다.

$x$ 가 기울기 $\lambda$ 의 노출점이면 측도를 $e^{\langle\lambda,Z_n\rangle}$ 으로 기울인 분포 아래에서 $Z_n/n$ 이 $x$ 로 수렴하고, 우도비가 $e^{-n\Lambda^\ast(x)}$ 를 내놓는다. 본질적 매끄러움이 $\mathcal D^\circ$ 의 기울기로 노출되는 점들만으로 하계의 하한을 전부 채우게 한다.

## 독립 경우

$Z_n=S_n=X_1+\dots+X_n$ 이고 $X_i$ 가 독립이고 같은 분포를 따르면 $\Lambda_n(\lambda)=n\Lambda_1(\lambda)$ 이므로 $\Lambda=\Lambda_1$ 이다. $\Lambda_1$ 이 모든 $\lambda$ 에서 유한하면 가파름 조건이 공백이고 정리가 Cramér 정리를 준다.

## 미분불가능한 극한의 반례

$Z_n/n$ 이 확률 $1/2$ 로 $A$ 를, 확률 $1/2$ 로 $-A$ 를 값으로 갖는 열을 놓는다($A\gt 0$). 그러면

$$
\tfrac1n\Lambda_n(\lambda)=\tfrac1n\log\bigl(\tfrac12e^{n\lambda A}+\tfrac12e^{-n\lambda A}\bigr)
$$

이다. 괄호 안에서 큰 쪽 항 $\frac12e^{n\vert\lambda\vert A}$ 를 묶어 내면 나머지는 $1+e^{-2n\vert\lambda\vert A}$ 이고, 이것은 $1$ 과 $2$ 사이에 있다.

$$
\begin{aligned}
\tfrac1n\Lambda_n(\lambda)&=A\vert\lambda\vert+\tfrac1n\log\tfrac12\cr
&\quad+\tfrac1n\log\bigl(1+e^{-2n\vert\lambda\vert A}\bigr)
\end{aligned}
$$

뒤의 두 항은 $0$ 으로 가므로 $\Lambda(\lambda)=A\vert\lambda\vert$ 이고 $\lambda=0$ 에서 미분가능하지 않다. $\vert x\vert\le A$ 이면 $\lambda x\le\vert\lambda\vert\thinspace\vert x\vert\le A\vert\lambda\vert$ 이어서 $\lambda x-A\vert\lambda\vert\le 0$ 이고 $\lambda=0$ 에서 $0$ 이다. $\vert x\vert\gt A$ 이면 $\lambda$ 를 $x$ 와 같은 부호로 키울 때 $\vert\lambda\vert(\vert x\vert-A)$ 가 한없이 커진다. 그래서 $\Lambda^\ast(x)$ 는 $\vert x\vert\le A$ 에서 $0$ 이고 그 밖에서 $\infty$ 다. 원점의 작은 열린 근방 $G$ 를 잡으면 $\mu_n(G)=0$ 이므로 왼쪽 하계는 $-\infty$ 인데 오른쪽은 $-\inf_{x\in G}\Lambda^\ast(x)=0$ 이다. 하계가 깨진다.

상계는 이 예에서도 성립한다. 두 부등식 가운데 미분가능성을 요구하는 쪽이 하계다.

## Markov 연쇄의 덧셈 함수

유한 상태공간의 [Markov 연쇄](markov-chains.md)에서 기약이고 비주기적인 전이행렬 $P$ 와 함수 $f$ 를 놓고 $S_n=\sum_{i=1}^nf(X_i)$ 라 하자. 기울인 [행렬](matrices.md)을 $P_\lambda(x,y)=P(x,y)e^{\lambda f(y)}$ 로 두면

$$
\Lambda(\lambda)=\log\rho(P_\lambda)
$$

이고 $\rho$ 는 Perron [고윳값](eigenvalues.md)이다.[^2] 시작 분포를 행벡터 $\mu_0$ 이라 하자. $e^{\lambda S_n}$ 은 경로의 각 걸음 $x_{i-1}\to x_i$ 에 인자 $e^{\lambda f(x_i)}$ 를 붙인 곱이므로, 경로에 대한 합이 행렬 곱이 된다.

$$
\begin{aligned}
\mathbb E\lbrack e^{\lambda S_n}\rbrack&=\sum_{x_0,\dots,x_n}\mu_0(x_0)\prod_{i=1}^nP(x_{i-1},x_i)e^{\lambda f(x_i)}\cr
&=\mu_0P_\lambda^n\mathbf 1
\end{aligned}
$$

$\mathbf 1$ 은 모든 성분이 $1$ 인 열벡터다. $P_\lambda$ 는 $P$ 와 같은 자리에 양수가 있어 기약이고 비주기적이므로, $P_\lambda^n$ 이 $\rho(P_\lambda)^n$ 곱하기 양의 행렬로 수렴하고 $\frac1n\log\mu_0P_\lambda^n\mathbf 1\to\log\rho(P_\lambda)$ 다. [Perron–Frobenius 정리](perron-frobenius.md)가 $\rho(P_\lambda)$ 를 단순 고윳값으로 주므로 $\rho$ 가 $\lambda$ 에 해석적으로 의존하고 $\Lambda$ 가 $\mathbb R$ 전체에서 매끄럽다. 정리의 가정이 모두 성립하므로 $S_n/n$ 이 $\Lambda^\ast$ 로 대편차 원리를 만족한다.

개요의 날씨에서 상태는 맑음과 비, $P$ 의 대각성분은 $0.9$, $f$ 는 맑은 날 $1$, 비 온 날 $0$ 이다. $a=e^\lambda$ 로 두면 기울인 행렬은 다음과 같다.

$$
P_\lambda=\begin{pmatrix}0.9a&0.1\cr 0.1a&0.9\end{pmatrix}
$$

대각합은 $0.9(a+1)$ 이고 [행렬식](determinants.md)은 $0.81a-0.01a=0.8a$ 다. 고윳값은 $t^2-0.9(a+1)t+0.8a=0$ 의 근이고, 그 가운데 큰 근이 $\rho$ 다.

$$
\rho(P_\lambda)=\frac{0.9(a+1)+\sqrt{0.81(a+1)^2-3.2a}}{2}
$$

이다. $\lambda=0$ 이면 $a=1$ 이고 근호 안이 $3.24-3.2=0.04$ 여서 $\rho=(1.8+0.2)/2=1$, $\Lambda(0)=0$ 이다.

개요의 비율 $0.8$ 에서 $\lambda x-\Lambda(\lambda)$ 를 수치로 최대화하면 $\lambda\approx 0.167$ 에서 $\Lambda^\ast(0.8)\approx 0.022$ 다. 날마다 독립인 공정한 동전이면 같은 비율의 지수가 $0.8\log 1.6+0.2\log 0.4\approx 0.193$ 이다. 날씨가 이어지는 마을에서는 맑은 날이 한 번 오면 길게 이어지므로 비율이 $0.8$ 로 치우칠 확률이 지수에서 아홉 배쯤 느리게 줄어든다.

# 활용

- 위 계산이 기약 유한 연쇄의 시간평균에 대편차 원리를 준다. 상태공간이 일반적인 경우의 비율함수는 경험측도에 대한 Donsker–Varadhan 범함수(Donsker–Varadhan functional)로 쓴다.
- 통계역학에서 $\Lambda$ 가 단위 부피당 자유에너지, $\Lambda^\ast$ 가 엔트로피에 대응한다. $\Lambda$ 가 꺾이는 자리가 상전이이고, 그 자리에서 정리의 가정이 깨지는 것과 두 상의 공존이 대응한다.
- 상관이 있는 열의 꼬리 확률을 추정할 때 적률생성함수의 극한만 계산하면 되므로, 스펙트럼 방법으로 $\Lambda$ 를 얻는 모형에서 [집중부등식](concentration-inequalities.md)보다 정확한 지수를 준다.
- 중요도 표본추출(importance sampling)에서 기울인 분포를 고르는 기준이 $\Lambda'(\lambda)=x$ 이고, 이 방정식의 해가 정리의 하계가 쓰는 기울기와 같다.

[^1]: Amir Dembo, Ofer Zeitouni, *Large Deviations Techniques and Applications*, 2판, Springer, 1998, 2.3 절. 원 논문은 Jürgen Gärtner, "On large deviations from the invariant measure", *Theory of Probability and Its Applications* 22 (1977), 24–39 와 Richard S. Ellis, "Large deviations for a general class of random vectors", *Annals of Probability* 12 (1984), 1–12 이다.
[^2]: Dembo, Zeitouni, 위 책 3.1 절.

# 연관 문서

## 선수지식

- [대편차 원리](large-deviations.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #information_theory #analysis
