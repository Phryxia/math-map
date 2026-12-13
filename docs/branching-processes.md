# 분지과정

# 개요

**분지과정(branching process)** 은 각 개체가 서로 독립으로 같은 분포에서 자손 수를 뽑아 다음 세대를 만드는 확률과정이다. 한 개체가 자손을 $0$ 명이나 $2$ 명 반반의 확률로 낳으면 평균 자손 수는 $1$ 이어서 개체 수가 평균으로는 유지되지만, 가계가 언젠가 끊길 확률은 평균만으로 나오지 않는다. 자손 수의 [생성함수](generating-functions.md) $f$ 를 쓰면 소멸 확률은 $f(s)=s$ 의 가장 작은 해이고, 이 예에서는 $f(s)=(1+s^2)/2$ 이므로 소멸 확률이 $1$ 이다.

# 직관

한 개체가 자손을 $0$ 명 낳을 확률이 $1/2$, $2$ 명 낳을 확률이 $1/2$ 라 한다. 평균 자손 수는 $1$ 이므로 개체 수가 세대마다 평균적으로 유지된다. 그래도 가계가 끝날 확률을 묻는다.

$q$ 를 한 개체의 후손이 모두 끊길 확률이라 한다. 첫 세대에서 자손이 없으면 그대로 끊기고, 자손이 둘이면 두 가계가 독립으로 각각 끊겨야 한다.

$$
q=\tfrac12+\tfrac12q^2
$$

이 식은 $(q-1)^2=0$ 과 같으므로 $q=1$ 이다. 평균이 유지되는데도 소멸이 확률 $1$ 로 일어난다.

평균을 조금 올려 자손 수가 $0$ 일 확률 $1/3$, $2$ 일 확률 $2/3$ 로 바꾼다. 같은 식이 $q=\tfrac13+\tfrac23q^2$ 이고, 양변에 $3$ 을 곱해 정리하면 $2q^2-3q+1=(2q-1)(q-1)=0$ 이어서 근은 $q=1$ 과 $q=1/2$ 다. 소멸 확률은 작은 쪽인 $1/2$ 이고 절반의 가계가 영원히 살아남는다. 두 계산의 차이는 평균 자손 수가 $1$ 인지 $4/3$ 인지뿐이다.

# 정의

## Galton–Watson 과정

자손 수 분포 $p_k=P(\xi=k)$ 를 고정한다. $Z_0=1$ 로 두고 다음으로 정의한다.

$$
Z_{n+1}=\sum_{i=1}^{Z_n}\xi_i^{(n)}
$$

$\xi_i^{(n)}$ 은 모두 독립이고 $\xi$ 와 같은 분포다. $\lbrace Z_n\rbrace$ 을 **Galton–Watson 과정(Galton–Watson process)** 이라 하고, 이는 상태공간이 $\mathbb Z\_{\ge0}$ 이고 $0$ 이 흡수상태인 [Markov 연쇄](markov-chains.md)다. 직관 절의 첫 예는 $p_0=p_2=1/2$ 이고, $Z_1$ 은 $0$ 이나 $2$ 이며 $Z_2$ 는 $0$, $2$, $4$ 가운데 하나다.

## 자손 생성함수

$$
f(s)=E\lbrack s^\xi\rbrack=\sum_{k\ge0}p_ks^k,\qquad 0\le s\le1
$$

$f$ 를 **자손 생성함수(offspring generating function)** 라 하고, 평균 자손 수는 $m=f'(1)=E\lbrack\xi\rbrack$ 이다. 직관 절의 두 예에서 $f(s)=(1+s^2)/2$, $m=1$ 이고 $f(s)=1/3+2s^2/3$, $m=4/3$ 이다.

## 소멸 확률

$$
q=P(\exists n:Z_n=0)
$$

$q$ 를 **소멸 확률(extinction probability)** 이라 한다. 직관 절의 두 예에서 $q=1$ 과 $q=1/2$ 다.

# 성질

## 생성함수의 합성

$Z_n$ 의 생성함수는 $f$ 의 $n$ 겹 합성 $f^{\circ n}$ 이다.

세대 $n+1$ 의 개체 수는 세대 $n$ 의 개체마다 독립인 자손 수의 합이다. 그래서 [조건부 기댓값](conditional-expectation.md)에서 $s$ 의 거듭제곱이 개체마다의 곱으로 나뉜다.

$$
\begin{aligned}
E\lbrack s^{Z_{n+1}}\mid Z_n\rbrack&=\prod_{i=1}^{Z_n}E\lbrack s^{\xi_i^{(n)}}\rbrack\cr
&=f(s)^{Z_n}
\end{aligned}
$$

$Z_n$ 의 생성함수를 $G_n(s)=E\lbrack s^{Z_n}\rbrack$ 라 하자. 양변의 기댓값을 취하면 $G_{n+1}(s)=E\lbrack f(s)^{Z_n}\rbrack=G_n(f(s))$ 이다. $G_0(s)=s$ 이므로 귀납법으로 $G_n=f^{\circ n}$ 이다. 첫 예에서 두 세대 안에 사라질 확률은 다음과 같다.

$$
\begin{aligned}
P(Z_2=0)=G_2(0)&=f(f(0))\cr
&=f(1/2)=5/8
\end{aligned}
$$

$Z_n$ 의 평균은 $m^n$ 이다. $G_{n+1}=G_n\circ f$ 를 $s=1$ 에서 [연쇄법칙](chain-rule.md)으로 미분하면 $f(1)=1$ 이므로 $G_{n+1}'(1)=G_n'(1)\thinspace f'(1)=m\thinspace G_n'(1)$ 이고, $G_0'(1)=1$ 에서 $m^n$ 이 나온다.

## 소멸 판정

$q$ 는 $\lbrack 0,1\rbrack$ 에서 $f(s)=s$ 의 가장 작은 근이다. $m\le1$ 이면 $q=1$ 이고, $m\gt1$ 이면 $q\lt1$ 이다. 단 $p_1=1$ 인 경우는 제외한다.

$0$ 은 흡수상태이므로 사건 $\lbrace Z_n=0\rbrace$ 은 $n$ 에 대해 커지고, 그 합집합이 소멸이다. 그래서 $q_n=P(Z_n=0)=f^{\circ n}(0)$ 이 $q$ 로 증가 수렴하고, $q_{n+1}=f(q_n)$ 에서 $f$ 의 연속성으로 극한이 고정점이다. $r$ 이 $\lbrack 0,1\rbrack$ 의 아무 고정점이면 $q_0=0\le r$ 이고, $f$ 가 증가하므로 $q_n\le r$ 에서 $q_{n+1}=f(q_n)\le f(r)=r$ 이다. 그래서 $q\le r$ 이고 $q$ 가 가장 작은 근이다.

$f$ 는 계수가 음이 아닌 거듭제곱급수여서 $\lbrack 0,1\rbrack$ 에서 볼록이고 증가하므로, 볼록함수 $f(s)-s$ 의 영점인 고정점은 $f$ 가 일차식이 아닌 한 많아야 둘이다. $s=1$ 에서의 접선으로 아래를 누르면 다음과 같다.

$$
\begin{aligned}
f(s)&\ge f(1)+f'(1)(s-1)\cr
&=1-m(1-s)
\end{aligned}
$$

$m\le1$ 이면 오른쪽이 $s$ 이상이어서 $f$ 의 그래프가 대각선 위에 있고, 등호는 $f$ 가 일차식이고 $m=1$ 인 $p_1=1$ 경우에만 모든 $s$ 에서 성립하므로 그 밖에서는 $s=1$ 만 고정점이다. $m\gt1$ 이면 $f'(1)\gt1$ 이라 $s$ 가 $1$ 바로 왼쪽일 때 $f(s)\lt s$ 이고, $f(0)=p_0\ge 0$ 이므로 중간값 정리로 $s=1$ 왼쪽에 고정점이 하나 더 생긴다. 둘째 예의 $f(s)=\tfrac13+\tfrac23s^2$ 에서는 $f(0.9)=0.873\lt 0.9$ 이다.

$m=1$ 에서는 $E\lbrack Z_n\rbrack=1$ 이지만 $P(Z_n\gt0)\to0$ 이다. 첫 예에서 $1-q_n$ 을 계산하면 $n=1,2,3$ 에서 $1/2$, $3/8$, $39/128$ 이고, $n=100$ 에서 약 $0.019$, $n=1000$ 에서 약 $0.002$ 로 대략 $2/n$ 처럼 줄어든다. 그래서 $Z_n\gt0$ 을 조건으로 한 평균 $1/P(Z_n\gt0)$ 이 한없이 커진다.

## Martingale 과 극한

$W_n=Z_n/m^n$ 은 [Martingale](martingales.md)이다. 앞 절과 같이 개체마다 나누면 $E\lbrack Z_{n+1}\mid Z_n\rbrack=mZ_n$ 이고, 양변을 $m^{n+1}$ 로 나누면 $E\lbrack W_{n+1}\mid Z_n\rbrack=W_n$ 이다. $m\gt1$ 이고 $E\lbrack\xi^2\rbrack\lt\infty$ 이면 $W_n$ 이 평균 $1$ 의 극한 $W$ 로 수렴하고, $W\gt0$ 일 확률이 생존 확률 $1-q$ 와 같다. 생존한 가계는 개체 수가 $m^n$ 의 상수배로 자란다. 2차 적률 조건은 [Kesten–Stigum 정리](kesten-stigum-theorem.md)에서 $\mathbb E\lbrack\xi\log^+\xi\rbrack\lt\infty$ 로 약해지고, 이 조건이 깨지면 $W=0$ 이다.

$m=1$ 에서는 $W_n=Z_n$ 이 Martingale 이지만 극한이 $0$ 이므로 평균이 보존되지 않는다. 균등적분성(uniform integrability)이 깨지는 표준적인 예다.

# 활용

- 전염병의 초기 확산. [SIR 모형](sir-model.md)에서 한 감염자가 평균 $m$ 명을 감염시키는 모형에서 $m\gt1$ 이 대규모 유행의 조건이고, $q$ 가 작은 집단에서 저절로 끝날 확률이다.
- [Erdős–Rényi 그래프](erdos-renyi-graphs.md)의 성분 크기. 한 정점에서 너비 우선으로 퍼지는 과정이 이항 자손 분포의 분지과정으로 근사되고, 평균 차수 $1$ 이 거대 성분의 임계점이다.
- 핵분열 연쇄반응. 중성자 하나가 만드는 다음 세대 중성자 수의 평균이 임계 조건을 정한다.
- 생성함수의 합성. 전체 후손 수의 분포는 [Lagrange 반전 공식](lagrange-inversion.md)으로 자손 생성함수에서 얻고, 자손 수가 $0$ 또는 $2$ 인 경우 [Catalan 수](catalan-numbers.md)가 나온다.

# 연관 문서

## 선수지식

- [생성함수](generating-functions.md)
- [Markov 연쇄](markov-chains.md)

## 더 알아보기

- [침투](percolation.md)
- [SIR 모형](sir-model.md)
- [구성 모형](configuration-model.md)
- [접촉 과정](contact-process.md)
- [Kesten–Stigum 정리](kesten-stigum-theorem.md)

#probability #combinatorics #graph_theory
