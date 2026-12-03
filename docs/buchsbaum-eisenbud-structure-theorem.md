# Buchsbaum–Eisenbud 구조 정리

# 개요

**Buchsbaum–Eisenbud 구조 정리(Buchsbaum–Eisenbud structure theorem)** 는 높이 3 의 Gorenstein 아이디얼이 홀수 크기 교대 행렬의 Pfaffian 들로 생성된다는 정리다. 세 변수 다항식환에서 $(x^2,y^2,z^2)$ 로 나눈 환은 Gorenstein 이지만, 생성원 $xyz$ 를 하나 더한 $(x^2,y^2,z^2,xyz)$ 로 나눈 환은 Gorenstein 이 아니다. 이 정리는 Gorenstein 아이디얼의 생성원 개수가 항상 홀수라는 것과 그 자유 분해의 모양을 행렬 하나로 정해, 이런 판정을 생성원을 세는 것으로 시작하게 한다.

# 직관

$S=k\lbrack x,y,z\rbrack$ 에서 $R=S/(x^2,y^2,z^2)$ 의 기저는 $1,x,y,z,xy,xz,yz,xyz$ 다. 모든 변수를 곱해 $0$ 이 되는 원소, 곧 소클(socle)은 $xyz$ 하나가 펼치는 $1$ 차원 공간이다. [Gorenstein 환](gorenstein-rings.md)은 이런 몫환에서 소클이 $1$ 차원인 것이다.

$xyz$ 를 아이디얼에 더하면 기저가 $1,x,y,z,xy,xz,yz$ 로 줄고, 이번에는 $xy$, $xz$, $yz$ 가 모두 소클에 든다. 소클이 $3$ 차원이므로 Gorenstein 이 아니다. 앞의 아이디얼은 생성원이 $3$ 개, 뒤의 아이디얼은 $4$ 개다.

$(x^2,y^2,z^2)$ 의 생성원은 다음 $3\times 3$ 교대 행렬에서 행과 열을 하나씩 지운 $2\times 2$ 교대 행렬의 Pfaffian 이다.

$$
A=\begin{pmatrix}0 & z^2 & -y^2\cr -z^2 & 0 & x^2\cr y^2 & -x^2 & 0\end{pmatrix}
$$

첫째 행과 열을 지우면 $x^2$, 둘째를 지우면 $-y^2$, 셋째를 지우면 $z^2$ 이 남는다. 정리는 높이 3 의 Gorenstein 아이디얼이 모두 이렇게 홀수 크기 교대 행렬에서 나온다는 것이다.

# 정의

## 교대 행렬과 Pfaffian

정사각행렬 $A$ 가 $A^{\mathsf T}=-A$ 이고 대각성분이 $0$ 이면 **교대 행렬(alternating matrix)** 이라 한다. 짝수 크기 교대 행렬의 Pfaffian $\mathrm{Pf}$ 는 [Kasteleyn 정리](kasteleyn-theorem.md) 문서의 정의를 따르고, $\mathrm{Pf}(A)^2=\det A$ 다.

$n=2m+1$ 크기 교대 행렬 $A$ 에서 $i$ 번째 행과 열을 지운 $2m$ 크기 교대 행렬의 Pfaffian 에 $(-1)^{i+1}$ 을 곱한 것을 $p_i$ 라 하자. $p_1,\dots,p_n$ 이 생성하는 아이디얼을 $\mathrm{Pf}\_{2m}(A)$ 라 쓴다.

## 높이 3 의 Gorenstein 아이디얼

$S$ 를 정칙 국소환이나 다항식환, $I$ 를 높이 $3$ 인 아이디얼이라 하자. $S/I$ 가 Gorenstein 이면 $I$ 를 **높이 3 의 Gorenstein 아이디얼** 이라 한다. 직관 절의 $(x^2,y^2,z^2)$ 가 그런 예다.

# 성질

## 구조 정리

> **정리.** $n=2m+1$ 크기 교대 행렬 $A$ 의 성분이 극대 아이디얼에 들고 $I=\mathrm{Pf}\_{2m}(A)$ 의 높이가 $3$ 이면, $I$ 는 Gorenstein 이고 최소 자유 분해가 다음과 같다. 거꾸로 높이 3 의 Gorenstein 아이디얼은 모두 이렇게 얻어진다[^1].

$$
0\to S\xrightarrow{\ p^{\mathsf T}\ }S^n\xrightarrow{\ A\ }S^n\xrightarrow{\ p\ }S\to S/I\to 0
$$

$p=(p_1,\dots,p_n)$ 이다. 직관 절의 $(x^2,y^2,z^2)$ 는 $n=3$ 이고, 이 분해는 [Koszul 복합체](koszul-complex.md)다.

증명의 요지. $S/I$ 가 Cohen–Macaulay 이므로 [Hilbert syzygy 정리](hilbert-syzygy-theorem.md)의 최소 자유 분해는 길이가 $3$ 이다. Gorenstein 이면 이 분해가 자기 쌍대여서 마지막 자리가 $S$ 이고 가운데 두 자리가 서로의 쌍대다. 분해 위에 곱 구조를 주면 가운데 사상을 교대 행렬로 고를 수 있고, 그 행렬의 $2m$ 차 Pfaffian 들이 첫 사상의 성분이 된다.

## 생성원의 개수는 홀수

분해의 완전성에서 $A$ 의 계수는 $n-1$ 이다. 교대 행렬의 계수는 짝수이므로 $n-1$ 이 짝수이고, 최소 생성원의 개수 $n$ 은 홀수다.

직관 절의 $(x^2,y^2,z^2,xyz)$ 는 높이가 $3$ 이고 최소 생성원이 $4$ 개이므로 이 정리만으로도 Gorenstein 이 아니다.

## 여차원 2 와의 비교

높이 $2$ 의 완전 아이디얼은 $n\times(n+1)$ 행렬의 $n$ 차 소행렬식으로 생성된다는 [Hilbert–Burch 정리](hilbert-burch-theorem.md)가 있다. 높이 $2$ 의 Gorenstein 아이디얼은 완전교차, 곧 생성원이 $2$ 개인 것뿐이다. 높이 $3$ 에서는 Gorenstein 아이디얼이 완전교차가 아닐 수 있고, 생성원이 $5,7,9,\dots$ 개인 것이 있다.

# 활용

- 타원 정규 곡선. 타원곡선을 차수 $5$ 로 $\mathbb P^4$ 에 묻으면 그 아이디얼은 일차식 성분의 $5\times 5$ 교대 행렬의 Pfaffian 다섯 개로 생성된다. [Nₚ 성질](property-np.md) 문서의 $d=5$ 분해가 이 정리의 분해다.
- Artin Gorenstein 환. 세 변수 다항식환의 Artin Gorenstein 몫환은 이 정리로 교대 행렬 하나로 적히고, 가능한 [Hilbert 함수](hilbert-functions.md)가 대칭이며 단봉이라는 Stanley 의 결과가 이 표현에서 나온다.
- [완전교차환](complete-intersection-rings.md). 높이 $3$ 에서 Gorenstein 이지만 완전교차가 아닌 환은 생성원이 $5$ 개 이상인 Pfaffian 아이디얼로 나눈 몫이다.

[^1]: D. A. Buchsbaum, D. Eisenbud, "Algebra structures for finite free resolutions, and some structure theorems for ideals of codimension 3", *American Journal of Mathematics* 99 (1977), 447–485.

# 연관 문서

## 선수지식

- [Gorenstein 환](gorenstein-rings.md)
- [Hilbert syzygy 정리](hilbert-syzygy-theorem.md)

## 더 알아보기

아직 연결한 문서가 없다.

#ring_theory #algebra #combinatorics
