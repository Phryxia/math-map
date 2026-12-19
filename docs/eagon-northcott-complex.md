# Eagon–Northcott 복합체

# 개요

**Eagon–Northcott 복합체(Eagon–Northcott complex)** 는 행렬의 최대 소행렬식들이 생성하는 아이디얼의 자유 분해를 행렬 하나에서 만드는 사슬 복합체다. $2\times 3$ 행렬의 $2\times 2$ 소행렬식 셋은 꼬인 삼차곡선의 방정식이고, 그 사이의 관계 둘은 행렬의 두 행에서 바로 읽힌다. 이 복합체는 소행렬식의 개수, 관계의 개수, 관계 사이의 관계까지를 행렬의 크기만으로 정하고, 소행렬식 아이디얼의 깊이가 가장 클 때 그것이 자유 분해가 된다.

# 직관

다음 $2\times 3$ 행렬에서 $j$ 번째 열을 지운 $2\times 2$ 소행렬식을 $\Delta_j$ 라 하자.

$$
\begin{pmatrix}a_1 & a_2 & a_3\cr b_1 & b_2 & b_3\end{pmatrix}
$$

행 $(a_1,a_2,a_3)$ 를 셋째 행으로 더한 $3\times 3$ 행렬은 같은 행이 둘이라 행렬식이 $0$ 이다. 그 행렬식을 셋째 행으로 전개하면 $a_1\Delta_1-a_2\Delta_2+a_3\Delta_3=0$ 이 나온다. 둘째 행으로도 같은 관계가 나오므로 세 소행렬식 사이에 관계가 둘 있다.

[유리 정규 곡선](rational-normal-curves.md)의 꼬인 삼차곡선에서는 $a=(x_0,x_1,x_2)$, $b=(x_1,x_2,x_3)$ 이고, 이 두 관계가 자유 분해의 둘째 단계다. 행렬이 커지면 관계 사이의 관계가 다시 생기고, 그 개수를 행렬의 크기로 센 것이 Eagon–Northcott 복합체다.

# 정의

$R$ 을 가환환, $F=R^f$, $G=R^g$ ($f\ge g$) 라 하고 $\varphi:F\to G$ 를 $g\times f$ 행렬로 주어진 사상이라 하자. $I_g(\varphi)$ 는 $g\times g$ 소행렬식 전체가 생성하는 아이디얼이다. $D_k(G^\ast)$ 를 $G^\ast$ 의 $k$ 차 나눗셈 거듭제곱(divided power)이라 하면, 다음 복합체를 **Eagon–Northcott 복합체** 라 한다.

$$
\begin{gathered}
0\to\bigwedge^{f}F\otimes D_{f-g}(G^\ast)\to\cdots\to\bigwedge^{g+1}F\otimes D_1(G^\ast)\cr
\to\bigwedge^{g}F\xrightarrow{\ \wedge^g\varphi\ }\bigwedge^{g}G=R
\end{gathered}
$$

$i\ge 1$ 번째 항은 $\bigwedge^{g+i-1}F\otimes D_{i-1}(G^\ast)$ 이고 길이는 $f-g+1$ 이다. 마지막 사상은 $g$ 개 기저 벡터의 쐐기곱을 그 열들의 소행렬식으로 보내므로 상이 $I_g(\varphi)$ 다.

직관 절은 $g=2$, $f=3$ 이고, 두 항의 계수가 $\binom32=3$, $\binom33\cdot 2=2$ 다.

# 성질

## 완전성

Eagon 과 Northcott 에 따르면, $I_g(\varphi)$ 의 깊이는 많아야 $f-g+1$ 이고, 깊이가 정확히 $f-g+1$ 이면 Eagon–Northcott 복합체는 $R/I_g(\varphi)$ 의 자유 분해다[^1].

그래서 이 경우 $R/I_g(\varphi)$ 는 사영 차원이 $f-g+1$ 이고, $R$ 이 Cohen–Macaulay 이면 $R/I_g(\varphi)$ 도 Cohen–Macaulay 다.

## 특수한 경우

- $g=1$ 이면 $\varphi$ 는 원소 $f$ 개의 행이고, 복합체는 그 원소열의 [Koszul 복합체](koszul-complex.md)다.
- $f=g+1$ 이면 길이가 $2$ 이고, [Hilbert–Burch 정리](hilbert-burch-theorem.md)의 분해다.
- $g=2$, $f=d$ 이면 $i$ 번째 항의 계수는 $\binom{d}{i+1}\cdot i$ 이고, 유리 정규 곡선의 Betti 수와 같다.

## 선형성

$\varphi$ 의 성분이 모두 일차식이면 첫 사상은 $g$ 차식이고 나머지 사상은 모두 일차식이다. 그래서 소행렬식 아이디얼은 $g$ 차의 선형 분해를 갖고, $\mathrm{reg}\thinspace R/I_g(\varphi)=g-1$ 이다.

# 활용

- 행렬식 다양체. 일반적인 $g\times f$ 행렬에서 계수가 $g-1$ 이하인 행렬의 다양체는 여차원이 $f-g+1$ 이고, 이 복합체가 그 아이디얼을 분해한다.
- 유리 정규 두루마리. [최소 차수 다양체](varieties-of-minimal-degree.md)의 두루마리는 $2\times(a_1+\cdots+a_k)$ 행렬의 소행렬식으로 정의되므로 분해가 이 복합체다. 그래서 최소 차수 다양체의 분해는 선형이다.
- 퇴화 궤적의 계산. 벡터다발 사이의 사상이 계수가 떨어지는 곳, 곧 퇴화 궤적(degeneracy locus)의 류를 계산하는 Porteous 공식의 대수적 바탕이 이 분해다.

[^1]: J. A. Eagon, D. G. Northcott, "Ideals defined by matrices and a certain complex associated with them", *Proceedings of the Royal Society of London, Series A* 269 (1962), 188–204. 현대적 서술은 D. Eisenbud, *Commutative Algebra with a View Toward Algebraic Geometry*, Graduate Texts in Mathematics 150, Springer, 1995, A2.6 절.

# 연관 문서

## 선수지식

- [Hilbert–Burch 정리](hilbert-burch-theorem.md)

## 더 알아보기

- [유리 정규 곡선](rational-normal-curves.md)

#ring_theory #algebra #combinatorics
