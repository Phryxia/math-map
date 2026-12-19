# Hilbert–Burch 정리

# 개요

**Hilbert–Burch 정리(Hilbert–Burch theorem)** 는 자유 분해의 길이가 2 인 몫환을 주는 아이디얼이 한 행렬의 최대 소행렬식들로 생성된다는 정리다. 사영평면의 세 점에서 $0$ 인 이차식은 셋이고, 그 셋 사이의 관계는 일차식 계수로 둘이 있다. 이 정리에 따르면 관계를 적은 $3\times 2$ 행렬 하나에서 세 방정식이 $2\times 2$ 소행렬식으로 다시 나온다. 그래서 평면의 점 집합 같은 여차원 2 대상의 방정식을 행렬 하나로 적을 수 있다.

# 직관

한 직선 위에 있지 않은 세 점 $(1:0:0)$, $(0:1:0)$, $(0:0:1)$ 에서 $0$ 인 다항식의 아이디얼은 $I=(xy,\thinspace yz,\thinspace zx)$ 다. [Castelnuovo–Mumford 정칙성](castelnuovo-mumford-regularity.md) 문서에서 이 아이디얼의 최소 자유 분해가 다음 꼴임을 보았다.

$$
0\to S(-3)^2\xrightarrow{\ M\ }S(-2)^3\to S\to S/I\to 0
$$

세 생성원 사이의 관계 $z\cdot xy-x\cdot yz=0$ 과 $x\cdot yz-y\cdot zx=0$ 을 열로 적으면 다음 행렬 $M$ 이다.

$$
M=\begin{pmatrix}z & 0\cr -x & x\cr 0 & -y\end{pmatrix}
$$

$M$ 에서 첫째 행을 지운 $2\times 2$ 행렬식은 $xy$, 둘째 행을 지운 것은 $-yz$, 셋째 행을 지운 것은 $zx$ 다. 부호를 번갈아 곱하면 처음의 세 생성원이 그대로 나온다. 관계만 알면 방정식이 행렬식으로 복원된다.

# 정의

$R$ 을 [Noether 환](noetherian-rings.md), $M$ 을 성분이 $R$ 에 있는 $(n+1)\times n$ 행렬이라 하자. $i$ 번째 행을 지운 $n\times n$ 소행렬식을 $\Delta_i$ 라 하고, $n\times n$ 소행렬식 전체가 생성하는 아이디얼을 $I_n(M)$ 이라 쓴다.

아이디얼 $I$ 의 몫 $R/I$ 가 길이 $2$ 의 자유 분해를 가질 때, 곧 다음 완전열이 있을 때를 다룬다.

$$
0\to R^n\xrightarrow{\ M\ }R^{n+1}\xrightarrow{\ f\ }R\to R/I\to 0
$$

$f$ 는 $I$ 의 생성원 $f_1,\dots,f_{n+1}$ 을 성분으로 하는 행이다. 직관 절에서는 $n=2$ 이고 $f=(xy,yz,zx)$ 다.

# 성질

## 정리

Hilbert–Burch 정리에 따르면, 위 완전열이 있으면 영인자가 아닌 $a\in R$ 이 있어 $f_i=(-1)^{i+1}a\Delta_i$ 이고 $I=a\thinspace I_n(M)$ 이다. $I$ 의 깊이가 $2$ 이상이면 $a$ 는 단원이고 $I=I_n(M)$ 이다[^1].

거꾸로 $I_n(M)$ 의 깊이가 $2$ 이상이면, $f_i=(-1)^{i+1}\Delta_i$ 로 둔 열이 $R/I_n(M)$ 의 자유 분해다.

증명은 행렬식 전개에서 시작한다. 열 $(-1)^{i+1}\Delta_i$ 는 $M$ 의 열과 곱해 $0$ 이 된다. $M$ 의 열 하나를 $M$ 옆에 더 세워 만든 정사각행렬은 같은 열이 두 번 나오므로, 이 행렬식을 그 열로 전개한 값이 $0$ 이기 때문이다. 그래서 $f$ 와 $(\Delta_i)$ 는 둘 다 $M$ 의 상을 죽이는 행이고, 완전성으로 두 행이 한 원소 $a$ 의 배수 관계에 있다.

## 여차원 2 의 Cohen–Macaulay 몫

$S=k\lbrack x_0,\dots,x_r\rbrack$ 에서 높이 $2$ 의 아이디얼 $I$ 를 잡자. Auslander–Buchsbaum 공식에 따르면 $S/I$ 가 Cohen–Macaulay 일 필요충분조건은 자유 분해의 길이가 $2$ 라는 것이다. 따라서 이런 $I$ 는 모두 어떤 $(n+1)\times n$ 행렬의 최대 소행렬식으로 생성된다. 사영평면의 유한 점 집합의 아이디얼이 그런 예다.

## 생성원이 둘이면 완전교차

$n=1$ 이면 $M$ 은 $2\times 1$ 행렬 $(g,h)^{\mathsf T}$ 이고 $I=(h,-g)$ 는 생성원이 둘인 완전교차다. 한 직선 위의 세 점의 아이디얼 $(x,\thinspace yz(y-z))$ 이 이 경우다. 높이 $2$ 의 Gorenstein 아이디얼은 분해가 자기 쌍대라 $n+1=2$ 이고, 그래서 완전교차뿐이다.

# 활용

- 평면 점 집합. 사영평면의 점 집합의 아이디얼은 행렬 $M$ 의 성분 차수만으로 [Hilbert 함수](hilbert-functions.md)와 생성원의 차수가 정해진다. 점의 개수는 이 차수들로 계산된다.
- 높이 3 의 비교. 높이 $3$ 의 Gorenstein 아이디얼을 교대 행렬의 Pfaffian 으로 적는 [Buchsbaum–Eisenbud 구조 정리](buchsbaum-eisenbud-structure-theorem.md)가 같은 꼴의 정리다.
- 행렬식 아이디얼. 최대 소행렬식 아이디얼의 분해를 일반 크기로 넓힌 것이 [Eagon–Northcott 복합체](eagon-northcott-complex.md)이고, $(n+1)\times n$ 인 경우가 이 정리의 분해다.

[^1]: D. Eisenbud, *Commutative Algebra with a View Toward Algebraic Geometry*, Graduate Texts in Mathematics 150, Springer, 1995, 20.4 절. 원논문은 D. Hilbert, "Über die Theorie der algebraischen Formen", *Mathematische Annalen* 36 (1890), 473–534 와 L. Burch, "On ideals of finite homological dimension in local rings", *Proceedings of the Cambridge Philosophical Society* 64 (1968), 941–948.

# 연관 문서

## 선수지식

- [Hilbert syzygy 정리](hilbert-syzygy-theorem.md)

## 더 알아보기

- [Eagon–Northcott 복합체](eagon-northcott-complex.md)

#ring_theory #algebra #linear_algebra
