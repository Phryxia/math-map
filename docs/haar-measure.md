# Haar 측도

# 개요

**Haar 측도(Haar measure)** 는 군 위의 평행이동 불변 측도다. 양의 [실수](real-numbers.md)를 곱셈으로 묶은 군에서 함수의 평균을 내려 하면, 보통의 적분은 함수를 $a$ 를 곱한 자리로 옮겼을 때 값이 $1/a$ 배가 되어 평균으로 쓸 수 없다. 구간의 길이를 그 위치의 값으로 나눠 재는 측도를 쓰면 옮겨도 적분이 변하지 않고, 이처럼 군의 연산으로 옮겨도 변하지 않는 측도가 Haar 측도다.

# 직관

유한군 $G$ 에서 함수의 평균은 $\frac1{\vert G\vert}\sum_{g\in G}f(g)$ 이고 이 값은 $f$ 를 $f(h\thinspace\cdot)$ 로 바꿔도 변하지 않는다. 원소 $h$ 를 곱해 함수를 옮기면 합에 들어가는 값들의 순서만 바뀐다.

양의 실수 전체를 곱셈으로 묶은 군 $(\mathbb R_{\gt 0},\times)$ 에서 함수의 평균을 내려 한다. 유한군에서 하던 대로 하면 $a$ 를 곱해 옮긴 함수의 평균이 원래 평균과 같아야 한다. 이미 아는 적분은 [Lebesgue 적분](lebesgue-integral.md)이므로 그것으로 계산해 본다.

$$
\int_0^\infty f(ax)\thinspace dx=\frac1a\int_0^\infty f(y)\thinspace dy
$$

$y=ax$ 로 바꾸면 $dy=a\thinspace dx$ 라서 $1/a$ 가 남는다. $a$ 를 곱해 옮기기만 했는데 값이 $a$ 에 따라 달라지므로 이 적분은 평균이 아니다. $1/a$ 가 남은 것은 $x$ 근처의 짧은 구간에 $a$ 를 곱하면 길이가 $a$ 배가 되기 때문이므로, 구간마다 길이를 그 위치의 $x$ 로 나눠 두면 늘어난 만큼이 상쇄된다.

$$
\int_0^\infty f(ax)\thinspace\frac{dx}x=\int_0^\infty f(y)\thinspace\frac{dy}y
$$

$y=ax$ 로 바꾸면 $dy/y=a\thinspace dx/(ax)=dx/x$ 이므로 두 적분이 같다. 무게 $1/x$ 를 준 이 측도가 $(\mathbb R_{\gt 0},\times)$ 의 Haar 측도다.

# 정의

[위상군](topological-groups.md)은 곱 $(g,h)\mapsto gh$ 와 역원 $g\mapsto g^{-1}$ 이 연속인 위상공간 $G$ 다. $G$ 가 국소콤팩트(locally compact) Hausdorff 공간일 때, Borel 집합(Borel set) 위의 측도 $\mu$ 가 다음을 만족하면 **좌 Haar 측도(left Haar measure)** 라 한다.

- 콤팩트 집합의 측도가 유한하고 공집합이 아닌 열린집합의 측도가 양이다.
- 모든 $g\in G$ 와 Borel 집합 $A$ 에 대해 $\mu(gA)=\mu(A)$ 다.

직관 절의 $(\mathbb R_{\gt 0},\times)$ 에서 $\mu(A)=\int_A dx/x$ 는 구간 $\lbrack 1,2\rbrack$ 와 그것을 $3$ 배 옮긴 $\lbrack 3,6\rbrack$ 에 같은 값 $\log 2$ 를 준다. Lebesgue 측도는 두 구간에 $1$ 과 $3$ 을 주므로 좌 Haar 측도가 아니다.

둘째 조건 대신 $\mu(Ag)=\mu(A)$ 를 만족하는 것은 **우 Haar 측도(right Haar measure)** 다. 좌 Haar 측도가 우 Haar 측도이기도 한 군을 **유니모듈러(unimodular)** 군이라 한다. $(\mathbb R_{\gt 0},\times)$ 는 곱셈이 교환되므로 $\mu(aA)=\mu(Aa)$ 이고 유니모듈러다.

## 예

| 군 | 좌 Haar 측도 |
| --- | --- |
| $(\mathbb R,+)$ | Lebesgue 측도 $dx$ |
| $(\mathbb R_{\gt 0},\times)$ | $dx/x$ |
| 원 $\mathbb T=\lbrace z\in\mathbb C:\vert z\vert=1\rbrace$ | $d\theta/2\pi$ |
| 유한군 $G$ | 계수 측도(counting measure)의 $1/\vert G\vert$ 배 |
| $\mathrm{GL}\_n(\mathbb R)$ | $\vert\det X\vert^{-n}\thinspace dX$ |
| $p$ 진체 $\mathbb Q\_p$ | $\mathbb Z\_p$ 의 측도가 $1$ 인 측도 |

아핀 변환군 $G=\lbrace x\mapsto ax+b: a\gt 0,\thinspace b\in\mathbb R\rbrace$ 은 좌 Haar 측도가 $a^{-2}\thinspace da\thinspace db$ 이고 우 Haar 측도가 $a^{-1}\thinspace da\thinspace db$ 다. 둘이 다르므로 유니모듈러가 아니다.

# 성질

## 존재와 유일성

Haar 와 Weil 이 증명한 정리에 따르면 국소콤팩트 Hausdorff 위상군에는 좌 Haar 측도가 존재하고, 두 좌 Haar 측도는 양의 상수배로 서로 옮겨진다.

존재의 요지는 콤팩트 집합을 작은 열린집합의 평행이동으로 덮는 개수를 재는 것이다. 콤팩트 $K$ 와 공집합이 아닌 열린 $U$ 에 대해 $K$ 를 덮는 데 필요한 $U$ 의 좌평행이동의 최소 개수를 $(K:U)$ 라 하면, 기준 콤팩트 집합 $K\_0$ 을 하나 고정한 비 $(K:U)/(K\_0:U)$ 가 $U$ 를 항등원 쪽으로 줄일 때 갖는 극한값이 $\mu(K)$ 다. 각 $U$ 마다 이 비는 $(K:U)/(K\_0:U)\le(K:K\_0)$ 로 유계이고 좌평행이동에 불변이므로, 유계 구간의 곱공간에서 [Tychonoff 정리](tychonoff-theorem.md)로 극한을 하나 잡는다.

유일성의 요지는 좌 Haar 측도 $\mu$ , $\nu$ 에 대해 [Fubini 정리](fubini-tonelli.md)로 $\int f\thinspace d\mu\cdot\int g\thinspace d\nu$ 를 두 순서로 계산하는 것이다. 두 값이 같다는 데서 비 $\int f\thinspace d\mu/\int f\thinspace d\nu$ 가 $f$ 에 의존하지 않는 상수임이 나온다.

## 모듈러 함수

$\mu$ 가 좌 Haar 측도이면 $A\mapsto\mu(Ag)$ 도 좌 Haar 측도다. 유일성에서 양수 $\Delta(g)$ 가 있어

$$
\mu(Ag)=\Delta(g)\thinspace\mu(A)
$$

가 성립한다. $\Delta:G\to\mathbb R_{\gt 0}$ 은 연속 준동형이고 모듈러 함수(modular function)라 한다. 유니모듈러인 것은 $\Delta\equiv1$ 인 것과 같다.

콤팩트군, 아벨군, 이산군, 반단순(semisimple) [Lie 군](lie-groups.md)이 유니모듈러다. 콤팩트군에서는 $\Delta$ 의 상이 $\mathbb R_{\gt 0}$ 의 콤팩트 부분군이어서 $\lbrace 1\rbrace$ 뿐이다.

## 정규화

콤팩트군은 $\mu(G)\lt\infty$ 이므로 $\mu(G)=1$ 로 맞추면 좌 Haar 측도가 하나로 정해진다. 이 측도에 대한 적분이 유한군의 평균 $\frac1{\vert G\vert}\sum_g$ 를 대신한다. 콤팩트 열린 부분군 $K$ 를 갖는 군에서는 $\mu(K)=1$ 로 맞춘다. $p$ 진군에서 쓰는 정규화가 이것이다.

## 불변 측도의 몫

닫힌 부분군 $H\le G$ 에 대해 몫공간 $G/H$ 위에 $G$ 불변 측도가 있는 것은 $G$ 와 $H$ 의 모듈러 함수가 $H$ 위에서 일치하는 것과 같다. $G$ 와 $H$ 가 모두 유니모듈러이면 조건이 성립한다.

# 활용

- [Peter–Weyl 정리](peter-weyl.md)는 콤팩트군 $G$ 의 정규화된 Haar 측도로 $L^2(G)$ 를 만들고, 그 공간이 기약표현의 [행렬](matrices.md)성분으로 분해된다는 진술이다. 유한군 표현론에서 원소에 대한 평균을 내던 자리에 이 측도에 대한 적분을 쓴다.
- [Weyl 지표 공식](weyl-character-formula.md)의 해석적 증명은 콤팩트 연결 Lie 군의 Haar 측도를 극대원환면(maximal torus)으로 밀어낸다. 그 [상측도](pushforward-measure.md)가 Weyl 적분 공식(Weyl integration formula)의 Jacobi 행렬식 인자 $\frac1{\vert W\vert}\vert\Delta\vert^2$ 를 준다.
- [Sato–Tate 분포](sato-tate.md)는 정규화된 Frobenius 각이 $\mathrm{SU}(2)$ 의 [켤레류](conjugacy-classes.md)에서 Haar 측도로 등분포한다는 진술이다. 그 측도를 각 $\theta\in\lbrack 0,\pi\rbrack$ 의 분포로 옮기면 $\frac2\pi\sin^2\theta\thinspace d\theta$ 이고, 대각합 $2\cos\theta$ 의 분포로 옮기면 반원 분포(semicircle distribution)다.
- [아델](adeles.md)의 제한직적(restricted direct product)은 국소콤팩트라서 Haar 측도를 갖는다. [질량 공식](mass-formula.md)은 이중잉여류(double coset)의 부피를 이 측도로 재어 격자류의 개수 대신 부피를 센다.
- [Satake 동형](satake-isomorphism.md)은 $\mathrm{vol}(K)=1$ 로 정규화한 Haar 측도의 [합성곱](convolution.md)으로 비분기 Hecke 대수(unramified Hecke algebra)를 정의한다.

# 연관 문서

## 선수지식

- [측도](measure.md)
- [위상군](topological-groups.md)

## 더 알아보기

- [Peter–Weyl 정리](peter-weyl.md)
- [격자 부분군](lattice-subgroups.md)

#measure_theory #group_theory #functional_analysis #number_theory
