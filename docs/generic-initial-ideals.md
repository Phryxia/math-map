# 일반 초기 아이디얼

# 개요

**일반 초기 아이디얼(generic initial ideal)** 은 다항식의 변수를 무작위 일차결합으로 바꾼 뒤 취한 선두항 아이디얼이다. 아이디얼 $(x^2,y^2)$ 의 선두항 아이디얼은 자기 자신이지만, $y$ 를 $y+x$ 로 바꾸면 같은 도형을 적는 아이디얼의 선두항이 달라진다. 선두항 아이디얼이 좌표에 따라 바뀌면 그것으로 원래 아이디얼의 성질을 읽을 때 어느 좌표를 쓸지가 문제가 된다.

좌표를 일반적으로 잡으면 선두항 아이디얼이 하나로 정해지고, 그 아이디얼은 변수를 앞쪽으로 바꾸는 연산에 닫혀 있어 계산이 쉽다.

# 직관

$S=k\lbrack x,y\rbrack$ 에서 $x\gt y$ 인 차수 단항식 순서를 쓰고 $I=(x^2,y^2)$ 를 잡는다. 2 차 단항식은 $x^2\gt xy\gt y^2$ 순이고 $I\_2$ 는 $x^2$ 와 $y^2$ 가 생성하므로 선두항은 $x^2,y^2$ 이다. 3 차에서는 단항식 넷이 모두 $I$ 에 들어 선두항 아이디얼이 $(x^2,y^2)$ 다.

변수를 $x\mapsto x$, $y\mapsto y+cx$ ($c\ne0$) 로 바꾸면 $I$ 는 $x^2$ 와 다음 다항식으로 생성된다.

$$
(y+cx)^2=c^2x^2+2c\thinspace xy+y^2
$$

여기서 $x^2$ 의 $c^2$ 배를 빼면 $2c\thinspace xy+y^2$ 이 남고 선두항은 $xy$ 다. 2 차 선두항이 $x^2,xy$ 가 되고, 3 차는 여전히 단항식 넷이 모두 들어 $y^3$ 이 새로 필요하다. 그래서 바꾼 좌표의 선두항 아이디얼은 $(x^2,xy,y^3)$ 이다.

이 꼴의 변환 가운데 $c=0$ 만 $(x^2,y^2)$ 를 내고, 나머지 모든 $c$ 는 $(x^2,xy,y^3)$ 을 낸다. 두 아이디얼은 차수마다 빠지는 단항식의 수가 $1,2,1,0,\dots$ 으로 같지만, 생성원의 수는 둘과 셋으로 다르다.

# 정의

## 좌표 변환

$S=k\lbrack x\_1,\dots,x\_n\rbrack$ 이고 $k$ 는 무한체다. 가역 행렬 $g\in\mathrm{GL}\_n(k)$ 는 변수 $x\_j$ 를 $\sum\_ig\_{ij}x\_i$ 로 보내 $S$ 의 차수 보존 자기동형을 준다. 아이디얼 $I$ 의 상을 $gI$ 로 쓴다. 직관 절의 변환은 $x\_1=x$, $x\_2=y$ 에서 $g\_{12}=c$ 인 상삼각 행렬이다.

## 일반 초기 아이디얼

[Gröbner 기저](groebner-bases.md) 문서의 단항식 순서 $\succ$ 와 선두항을 쓰고, $I$ 의 원소들의 선두항이 생성하는 단항식 아이디얼을 $\mathrm{in}(I)$ 로 쓴다.

정리. $x\_1\succ x\_2\succ\cdots\succ x\_n$ 인 단항식 순서와 동차 아이디얼 $I$ 에 대해, $\mathrm{GL}\_n(k)$ 의 공집합이 아닌 Zariski 열린 부분집합 $U$ 가 있어 $g\in U$ 이면 $\mathrm{in}(gI)$ 가 모두 같다[^1]. 이 아이디얼을 $I$ 의 일반 초기 아이디얼이라 하고 $\mathrm{gin}(I)$ 로 쓴다.

직관 절에서 $\mathrm{gin}(x^2,y^2)=(x^2,xy,y^3)$ 이다. Zariski 열린 집합은 행렬 성분의 다항식 하나가 $0$ 이 아닌 곳을 포함하고, 직관 절에서는 $c\ne0$ 이 그 조건이다.

## Borel 고정 아이디얼

단항식 아이디얼 $J$ 가 $x\_j$ 로 나누어지는 원소 $m$ 마다 $i\lt j$ 이면 $x\_im/x\_j\in J$ 를 만족하면 **강안정(strongly stable)** 이라 한다. $(x^2,xy,y^3)$ 은 $xy$ 의 $y$ 를 $x$ 로 바꾼 $x^2$ 와 $y^3$ 의 $y$ 를 $x$ 로 바꾼 $xy^2$ 가 모두 들어 있어 강안정이고, $(x^2,y^2)$ 는 $xy$ 가 빠져 있어 강안정이 아니다.

# 성질

## Hilbert 함수

$\mathrm{gin}(I)$ 와 $I$ 의 [Hilbert 함수](hilbert-functions.md)는 같다. $g$ 가 차수 보존 자기동형이므로 $gI$ 와 $I$ 의 Hilbert 함수가 같고, Gröbner 기저 문서의 성질대로 선두항 아이디얼은 Hilbert 함수를 바꾸지 않는다.

## Borel 고정성

정리. $\mathrm{gin}(I)$ 는 상삼각 가역 행렬의 작용으로 변하지 않는다. $k$ 의 표수가 $0$ 이면 이것은 $\mathrm{gin}(I)$ 가 강안정인 것과 동치다[^1].

이것은 Galligo 가 증명하고 Bayer 와 Stillman 이 임의의 표수로 넓혔다. 표수 $p$ 에서는 $(x^p,y^p)$ 처럼 상삼각 작용으로 변하지 않으면서 강안정이 아닌 아이디얼이 있다.

## Bayer–Stillman 정리

정리. 표수 $0$ 에서 역사전식 차수 순서를 쓰면 $\mathrm{gin}(I)$ 와 $I$ 의 [Castelnuovo–Mumford 정칙성](castelnuovo-mumford-regularity.md)이 같고, $S/\mathrm{gin}(I)$ 와 $S/I$ 의 사영 차원도 같다[^2]. 이것을 **Bayer–Stillman 정리(Bayer–Stillman theorem)** 라 한다.

역사전식 차수 순서(degree reverse lexicographic order)는 차수가 같은 두 단항식 가운데 마지막 변수 $x\_n$ 의 지수가 작은 쪽을 크게 두고, 같으면 $x\_{n-1}$ 로 넘어가는 순서다. 두 변수에서는 사전식 차수 순서와 같으므로 직관 절의 순서가 이것이다.

직관 절에서 $S/(x^2,y^2)$ 의 자유 분해는 차수 $0$, $2,2$, $4$ 이고 $S/(x^2,xy,y^3)$ 의 자유 분해는 차수 $0$, $2,2,3$, $3,4$ 다. 단계 번호를 뺀 최댓값은 둘 다 $2$ 이고 사영 차원도 둘 다 $2$ 다.

## Eliahou–Kervaire 분해

강안정 아이디얼 $J$ 의 극소 생성원 $m$ 마다 $m$ 을 나누는 가장 큰 첨자의 변수 번호를 $\max(m)$ 이라 한다. 이때 [Hilbert syzygy 정리](hilbert-syzygy-theorem.md) 문서의 Betti 수가 다음과 같다[^3].

$$
\beta\_i(J)=\sum\_{m}\binom{\max(m)-1}{i}
$$

$(x^2,xy,y^3)$ 에서 $\max$ 는 $1,2,2$ 이므로 $\beta\_0=3$, $\beta\_1=0+1+1=2$ 다. 정칙성은 생성원 차수의 최댓값이 되어, $I$ 의 정칙성을 $\mathrm{gin}(I)$ 의 생성원 차수로 읽는다.

# 활용

- 정칙성의 계산. Bayer–Stillman 정리와 Eliahou–Kervaire 분해로 $I$ 의 정칙성이 역사전식 $\mathrm{gin}(I)$ 의 생성원 차수의 최댓값과 같다. Gröbner 기저 계산이 필요로 하는 차수의 기준이 이것이다[^2].
- Betti 수의 비교. 같은 Hilbert 함수의 아이디얼 사이에서 Betti 수는 $\mathrm{gin}$ 으로 갈 때 줄지 않는다. 직관 절에서 생성원이 둘에서 셋으로 늘었다.
- [Green 초평면 제한 정리](green-hyperplane-restriction.md). 역사전식 $\mathrm{gin}$ 에서 마지막 변수 $x\_n$ 이 일반적인 일차식 역할을 하므로, 초평면 단면의 Hilbert 함수를 단항식을 세어 계산한다[^4].

[^1]: D. Eisenbud, *Commutative Algebra with a View Toward Algebraic Geometry*, Graduate Texts in Mathematics 150, Springer, 1995, 15.9 절.
[^2]: D. Bayer, M. Stillman, "A criterion for detecting m-regularity", *Inventiones Mathematicae* 87 (1987), 1–11.
[^3]: S. Eliahou, M. Kervaire, "Minimal resolutions of some monomial ideals", *Journal of Algebra* 129 (1990), 1–25.
[^4]: M. Green, "Generic initial ideals", in *Six Lectures on Commutative Algebra*, Progress in Mathematics 166, Birkhäuser, 1998, 119–186.

# 연관 문서

## 선수지식

- [Gröbner 기저](groebner-bases.md)
- [Castelnuovo–Mumford 정칙성](castelnuovo-mumford-regularity.md)

## 더 알아보기

아직 연결한 문서가 없다.

#ring_theory #algebra #combinatorics #algorithms
