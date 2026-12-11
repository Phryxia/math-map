# Iwahori–Hecke 대수

# 개요

**Iwahori–Hecke 대수(Iwahori–Hecke algebra)** 는 [Coxeter 군](coxeter-groups.md)의 군대수에서 생성원의 제곱이 $1$ 이라는 관계를 매개변수 $q$ 가 들어간 이차 관계로 바꾼 대수다. 유한체 $\mathbb F_2$ 위의 평면에는 원점을 지나는 직선이 세 개 있고, 각 직선에 수를 하나씩 적은 표에 대칭과 어울리는 연산을 하려 하면, 그런 연산은 "다른 두 직선의 수를 더한다" 와 그 조합뿐이다.

이 연산 $T$ 는 $T^2=T+2$ 를 만족한다. Iwahori–Hecke 대수는 이런 연산들이 만족하는 관계를 생성원과 관계로 적은 대수이고, 유한체 위 행렬군의 표현을 Coxeter 군의 조합론으로 계산하는 데 쓰인다.

# 직관

[유한체](finite-fields.md) $\mathbb F_2$ 위의 평면 $\mathbb F_2^2$ 에서 원점을 지나는 직선은 $(1,0)$, $(0,1)$, $(1,1)$ 이 생성하는 세 개다. 직선마다 수 $f(\ell)$ 를 하나씩 적은 것을 함수 $f$ 로 본다. 가역 행렬은 직선을 직선으로 보내므로 이런 함수에 작용한다.

함수에 하는 선형 연산 가운데 가역 행렬의 작용과 교환하는 것을 찾는다. 가역 행렬은 직선 하나를 고정하고 나머지 둘을 맞바꿀 수 있으므로, 교환하는 연산은 "자기 자리의 수" 와 "다른 두 직선의 수의 합" 을 섞는 것뿐이다. 항등 연산 $1$ 과 다음 연산 $T$ 의 일차결합이다.

$$
(Tf)(\ell)=\sum_{m\ne\ell}f(m)
$$

$T$ 를 두 번 하면 $(T^2f)(\ell)=\sum_{m\ne\ell}\sum_{k\ne m}f(k)$ 이다. 직선 $\ell$ 의 수는 두 번, 다른 두 직선의 수는 한 번씩 더해지므로 $T^2=T+2$ 다.

$\mathbb F_q$ 에서는 직선이 $q+1$ 개이고 같은 계산으로 $T^2=(q-1)T+q$ 가 나온다. $q$ 자리에 $1$ 을 넣으면 $T^2=1$ 이 되어, 두 원소로 된 군의 군대수의 관계와 같다.

# 정의

## Iwahori–Hecke 대수

$(W,S)$ 를 Coxeter 군의 Coxeter 계, $\ell$ 을 길이 함수라 하자. $W$ 의 Iwahori–Hecke 대수 $\mathcal H\_q(W)$ 는 기저 $\lbrace T_w\rbrace\_{w\in W}$ 를 갖는 $\mathbb Z\lbrack q^{1/2},q^{-1/2}\rbrack$ 위의 자유가군이고, $s\in S$ 와 $w\in W$ 에 대해 곱셈이 다음으로 정해진다.

$$
T_sT_w=\begin{cases}T_{sw} & \ell(sw)\gt\ell(w)\cr qT_{sw}+(q-1)T_w & \ell(sw)\lt\ell(w)\end{cases}
$$

$w=s$ 이면 둘째 줄에서 $T_s^2=(q-1)T_s+q$ 이고, 이것은 $(T_s-q)(T_s+1)=0$ 과 같다. 직관 절의 $T$ 는 $W=S_2$ 이고 $q=2$ 인 경우의 $T_s$ 다.

## 생성원과 관계

$\mathcal H\_q(W)$ 는 $T_s$ $(s\in S)$ 로 생성되고, 다음 두 종류의 관계로 정해진다.

- 이차 관계. $(T_s-q)(T_s+1)=0$.
- 땋임 관계(braid relation). $s\ne t$ 이고 $st$ 의 위수가 $m$ 이면 $T_sT_tT_s\cdots=T_tT_sT_t\cdots$ 이고 양변은 각각 $m$ 개의 곱이다.

$W=S_3$ 이고 $s=(1\thinspace 2)$, $t=(2\thinspace 3)$ 이면 $m=3$ 이고 땋임 관계는 $T_sT_tT_s=T_tT_sT_t$ 다.

# 성질

## 기저의 존재

$w$ 의 최단 표현 $w=s_1s_2\cdots s_k$ 를 하나 골라 $T_w=T_{s_1}T_{s_2}\cdots T_{s_k}$ 로 두면 표현을 어떻게 고르든 값이 같다. 같은 원소의 두 최단 표현은 땋임 관계만으로 서로 바뀐다는 Matsumoto 정리(Matsumoto's theorem)를 쓴다. 이 $T_w$ 들이 생성원과 관계로 정한 대수의 기저이고, 차원은 $\vert W\vert$ 다[^1].

## 군대수로의 특수화

$q=1$ 을 넣으면 이차 관계가 $T_s^2=1$ 이 되고, 땋임 관계와 함께 [Coxeter 군](coxeter-groups.md)의 표시와 같아진다. 따라서 $\mathcal H\_1(W)$ 는 군대수 $\mathbb Z\lbrack W\rbrack$ 다.

## Iwahori 정리

$G=\mathrm{GL}\_n(\mathbb F_q)$, $B$ 를 가역 위삼각행렬의 부분군이라 하자. $G/B$ 위의 복소 함수 공간에 $G$ 가 작용하고, 이 작용과 교환하는 선형사상 전체가 이루는 대수는 $\mathcal H\_q(S_n)\otimes\mathbb C$ 와 동형이다[^2]. $G/B$ 를 $B$ 의 궤도로 나누면 궤도가 $S_n$ 의 원소와 하나씩 대응하고, 궤도 $BwB$ 의 지시함수로 만든 연산이 $T_w$ 다.

$n=2$ 이면 $G/B$ 는 $\mathbb F_q^2$ 의 직선 $q+1$ 개이고, 궤도는 "같은 직선" 과 "다른 직선" 둘이다. 직관 절의 $1$ 과 $T$ 가 이 두 궤도의 연산이다.

# 활용

- [Kazhdan–Lusztig 다항식](kazhdan-lusztig.md). Kazhdan–Lusztig 다항식은 $\mathcal H\_q(W)$ 의 표준 기저 $T_w$ 와, 막대 대합(bar involution)으로 고정되는 새 기저 사이의 변환 계수로 정의된다.
- [Temperley–Lieb 대수](temperley-lieb-algebras.md). Temperley–Lieb 대수는 $W=S_n$ 인 Iwahori–Hecke 대수의 몫이고, 이 몫 위의 자취로 [Jones 다항식](jones-polynomial.md)이 만들어진다.
- 유한 행렬군의 표현. Iwahori 정리로 $\mathrm{GL}\_n(\mathbb F_q)$ 의 $B$ 고정 벡터를 갖는 기약 표현이 $\mathcal H\_q(S_n)$ 의 기약 가군과 대응한다.

[^1]: J. E. Humphreys, *Reflection Groups and Coxeter Groups*, Cambridge University Press, 1990, 7 장.
[^2]: N. Iwahori, "On the structure of a Hecke ring of a Chevalley group over a finite field", *Journal of the Faculty of Science, University of Tokyo, Section I* 10 (1964), 215–236.

# 연관 문서

## 선수지식

- [Coxeter 군](coxeter-groups.md)
- [군의 표현](group-representations.md)

## 더 알아보기

- [Temperley–Lieb 대수](temperley-lieb-algebras.md)
- [Kazhdan–Lusztig 다항식](kazhdan-lusztig.md)
- [HOMFLY 다항식](homfly-polynomial.md)

#algebra #group_theory #combinatorics
