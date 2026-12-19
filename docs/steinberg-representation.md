# Steinberg 표현

# 개요

**Steinberg 표현(Steinberg representation)** 은 유한체 위의 행렬군 같은 유한 Lie 형 군의 기약표현으로, 차원이 군의 위수에 든 표수 $p$ 의 최대 거듭제곱과 같은 것이다. $\mathrm{GL}(2,\mathbb F_q)$ 는 평면 $\mathbb F_q^2$ 의 원점을 지나는 직선 $q+1$ 개를 뒤섞고, 직선마다 수 하나를 적되 합이 $0$ 이 되게 적은 배치의 공간은 차원이 $q$ 인 표현이다. Steinberg 표현은 이 구성을 모든 유한 Lie 형 군으로 넓히고, 지표값을 고정되는 직선이나 깃발의 개수로 계산한다.

# 직관

$G=\mathrm{GL}(2,\mathbb F_q)$ 는 $\mathbb F_q^2$ 의 직선 $q+1$ 개에 작용한다. 직선 위의 복소수값 함수 전체 $V$ 에 $G$ 가 작용하고, 그 [지표](character-table.md)는 $g$ 가 고정하는 직선의 개수다. 상수함수는 고정되므로, 값의 합이 $0$ 인 함수 전체 $\mathrm{St}$ 가 차원 $q$ 인 부분표현이고 지표는 고정 직선 수에서 $1$ 을 뺀 값이다.

$g$ 의 종류에 따라 이 값이 갈린다.

- 스칼라 행렬은 직선 $q+1$ 개를 모두 고정하므로 값이 $q$ 다.
- 고윳값이 $\mathbb F_q$ 의 서로 다른 두 수인 행렬은 고유직선 둘을 고정하므로 값이 $1$ 이다.
- 고윳값이 $\mathbb F_{q^2}\setminus\mathbb F_q$ 에 있는 행렬은 고정하는 직선이 없으므로 값이 $-1$ 이다.
- 대각 성분이 $1$ 이고 오른쪽 위 성분이 $1$ 인 상삼각행렬처럼 반단순이 아닌 행렬은 직선 하나를 고정하므로 값이 $0$ 이다.

반단순이 아닌 원소에서 값이 $0$ 이다. 반단순 원소, 곧 $\mathbb F_q$ 의 대수적 폐포에서 대각화되는 원소에서는 값의 절댓값이 그 원소의 중심화군의 위수에 든 $q$ 의 최대 거듭제곱이다. 스칼라의 중심화군은 $G$ 전체라서 그 값이 $q$ 이고, 나머지 반단순 원소의 중심화군은 원환면이라서 $1$ 이다.

# 정의

$G^F$ 는 유한 Lie 형 군이고, $B$ 는 $F$ 안정 Borel 부분군의 고정점 군, $W$ 는 [Weyl 군](weyl-groups.md), $S$ 는 단순 반사의 집합이다. $J\subseteq S$ 마다 $B$ 와 $J$ 가 생성하는 포물 부분군(parabolic subgroup) $P_J$ 가 있고, $P_\varnothing=B$, $P_S=G^F$ 이다.

**Steinberg 표현** $\mathrm{St}$ 는 다음 가상 지표로 주어지는 표현이다[^1].

$$
\mathrm{St}=\sum(-1)^{\vert J\vert}\thinspace\mathop{\mathrm{Ind}}\nolimits_{P_J}^{G^F}1
$$

합은 $S$ 의 부분집합 $J$ 전체에 걸치고, $\mathrm{Ind}$ 는 [유도 표현](induced-representations.md)이다. $\mathrm{GL}(2)$ 에서 $S$ 는 원소가 하나이고, 합은 $\mathop{\mathrm{Ind}}\nolimits_B^G1-1$ 이다. $\mathop{\mathrm{Ind}}\nolimits_B^G1$ 은 $G/B$, 곧 직선 $q+1$ 개 위의 함수 공간이므로 직관 절의 $\mathrm{St}$ 와 같다.

# 성질

## 기약성과 차원

$\mathrm{St}$ 는 기약표현이고, 차원은 $\vert G^F\vert$ 에 든 $p$ 의 최대 거듭제곱 $q^N$ 이다. $N$ 은 양근의 개수다[^1]. $\mathrm{GL}(n,\mathbb F_q)$ 에서 $N=n(n-1)/2$ 이다.

$\mathop{\mathrm{Ind}}\nolimits_B^{G^F}1$ 의 성분 가운데 $\mathrm{St}$ 는 중복도가 $1$ 이고, Weyl 군의 부호 표현에 대응한다. $\mathrm{GL}(n)$ 에서는 분할 $(1^n)$ 의 [멱단 지표](unipotent-characters.md)다.

## 지표값

$g\in G^F$ 의 Jordan 분해에서 멱단 부분이 항등원이 아니면 $\mathrm{St}(g)=0$ 이다. $g$ 가 반단순이면 다음 등식이 성립한다[^1].

$$
\mathrm{St}(g)=\pm\thinspace\vert C_{\mathbf G}(g)^F\vert_p
$$

$\vert\cdot\vert_p$ 는 위수에 든 $p$ 의 최대 거듭제곱이다. 직관 절의 네 경우가 이 공식의 $\mathrm{GL}(2)$ 판본이다.

## Tits 건물의 호몰로지

$G^F$ 자신이 아닌 포물 부분군들을 꼭짓점과 면으로 두고 역포함관계로 엮은 단체 복합체를 [Tits 건물](tits-buildings.md)이라 한다. 이 복합체는 차원이 $\vert S\vert-1$ 인 구면 $q^N$ 개의 쐐기합(wedge sum)과 호모토피 동치이고, 이것을 Solomon–Tits 정리(Solomon–Tits theorem)라 한다. $G^F$ 가 맨 위 차수의 호몰로지에 작용하는 표현이 $\mathrm{St}$ 다[^2].

$\mathrm{GL}(3,\mathbb F_q)$ 에서 Tits 건물은 사영평면의 점 $q^2+q+1$ 개와 직선 $q^2+q+1$ 개를 꼭짓점으로, 점과 그 점을 지나는 직선의 쌍을 간선으로 둔 그래프다. 직선마다 점이 $q+1$ 개이므로 간선 수 $E$ 와 꼭짓점 수 $V$ 는 다음 값이다.

$$
\begin{gathered}
E=(q^2+q+1)(q+1)\cr
V=2(q^2+q+1)
\end{gathered}
$$

이 그래프는 연결이고, 독립인 고리의 수는 $E-V+1=q^3$ 이다.

## 법 p 표현

$\mathrm{St}$ 의 차원이 $\vert G^F\vert$ 의 $p$ 부분 전체와 같으므로, $\mathrm{St}$ 를 표수 $p$ 로 내린 표현은 기약이고 사영 가군이다[^2]. 표수 $p$ 에서 유한 Lie 형 군의 표현이 대부분 반단순이 아닌 것과 달리 이 표현은 갈라지지 않는다.

# 활용

- 정수 계수 코호몰로지. Borel–Serre 쌍대성(Borel–Serre duality)은 $\mathrm{SL}(n,\mathbb Z)$ 의 유한 지수 부분군의 코호몰로지를 유리수 위 Tits 건물의 호몰로지인 Steinberg 가군의 호몰로지와 짝짓는다.
- [Deligne–Lusztig 이론](deligne-lusztig-theory.md). $\mathrm{GL}(n)$ 에서 $\mathrm{St}$ 는 $w\in S_n$ 마다 $\mathrm{sgn}(w)$ 를 곱한 Deligne–Lusztig 지표 $R_{\mathbf T_w}^1$ 들의 평균이다. 일반적으로 $\mathrm{St}$ 는 자명 표현의 Alvis–Curtis 쌍대(Alvis–Curtis dual)다.

[^1]: R. Steinberg, "Prime power representations of finite linear groups II", *Canadian Journal of Mathematics* 9 (1957), 347–351.

[^2]: J. E. Humphreys, "The Steinberg representation", *Bulletin of the American Mathematical Society* 16 (1987), 247–263.

# 연관 문서

## 선수지식

- [Chevalley 군](chevalley-groups.md)
- [유도 표현](induced-representations.md)

## 더 알아보기

- [Alvis–Curtis 쌍대성](alvis-curtis-duality.md)

#group_theory #algebra #algebraic_topology
