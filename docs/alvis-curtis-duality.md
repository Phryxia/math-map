# Alvis–Curtis 쌍대성

# 개요

**Alvis–Curtis 쌍대성(Alvis–Curtis duality)** 은 유한 Lie 형 군의 지표를 Levi 부분군으로 잘랐다 다시 유도한 것들의 교대합으로 보내는 사상으로, 기약 지표를 부호를 빼면 기약 지표로 보낸다. $\mathrm{GL}(2,\mathbb F_q)$ 에서 차원 $1$ 인 자명 지표와 차원 $q$ 인 Steinberg 지표는 생김새가 전혀 다르지만, 둘 다 상삼각행렬의 군에서 유도한 같은 표현에서 나온다. 이 사상은 그런 두 지표를 서로 바꾸고, 한쪽의 성질에서 다른 쪽의 성질을 읽게 한다.

# 직관

$G=\mathrm{GL}(2,\mathbb F_q)$ 에서 $B$ 는 상삼각행렬의 군, $T$ 는 대각행렬의 군이다. 지표 $\chi$ 를 [Harish-Chandra 유도](harish-chandra-induction.md)의 절단으로 $T$ 의 지표로 보냈다가 다시 $G$ 로 유도한 것을 $R_T{}^\ast R_T\chi$ 라 하자. 다음 차를 본다.

$$
D_G\chi=R_T{}^\ast R_T\chi-\chi
$$

자명 지표 $1$ 은 $R_T{}^\ast R_T1=\mathop{\mathrm{Ind}}\nolimits_B^G1=1+\mathrm{St}$ 이므로 $D_G1=\mathrm{St}$ 다. $\mathrm{St}$ 를 절단하면 $T$ 의 자명 지표이므로 $D_G\mathrm{St}=1$ 이다.

첨점 지표 $\chi$ 는 절단이 $0$ 이라서 $D_G\chi=-\chi$ 다. 서로 다른 두 지표 $\theta_1,\theta_2$ 에서 유도한 차원 $q+1$ 인 기약 지표 $\chi$ 는 절단이 $\theta_1\otimes\theta_2+\theta_2\otimes\theta_1$ 이고, 이것을 유도하면 $2\chi$ 라서 $D_G\chi=\chi$ 다. 네 경우 모두 결과가 기약 지표이거나 그 부호를 바꾼 것이다.

# 정의

$\mathbf G$ 는 연결 환원적 대수군, $F$ 는 Frobenius 사상, $\mathbf B$ 는 $F$ 안정 Borel 부분군이다. $S$ 는 단순 반사 가운데 $F$ 궤도들의 집합이고, $J\subseteq S$ 마다 $\mathbf B$ 를 포함하는 표준 포물 부분군과 그 Levi 부분군 $\mathbf L_J$ 가 있다.

$G^F$ 위의 류함수 $\chi$ 에 대해 **Alvis–Curtis 쌍대** 는 다음 류함수다[^1][^2].

$$
D_G\chi=\sum(-1)^{\vert J\vert}\thinspace R_{\mathbf L_J}^{\mathbf G}\thinspace{}^\ast R_{\mathbf L_J}^{\mathbf G}\chi
$$

합은 $S$ 의 부분집합 $J$ 전체에 걸친다. $J=S$ 이면 $\mathbf L_S=\mathbf G$ 이고 그 항은 $(-1)^{\vert S\vert}\chi$ 다. $\mathrm{GL}(2)$ 에서 $S$ 는 원소가 하나이고 $J=\varnothing$ 의 Levi 부분군이 대각행렬의 군이므로, 이 식은 직관 절의 $D_G\chi=R_T{}^\ast R_T\chi-\chi$ 다.

# 성질

## 대합과 등거리

$D_G\circ D_G$ 는 항등사상이고, $D_G$ 는 류함수의 내적을 보존한다[^3]. 그래서 기약 지표 $\chi$ 에 대해 $D_G\chi$ 는 내적이 $1$ 인 가상 지표이고, $\pm D_G\chi$ 가운데 하나가 기약 지표다.

## 자명 지표와 Steinberg 지표

$D_G1=\mathrm{St}$ 다. $\mathrm{St}$ 는 [Steinberg 표현](steinberg-representation.md)의 지표이고, 그 문서의 정의식이 $D_G1$ 을 풀어 쓴 것이다. 첨점 지표 $\chi$ 에서는 $J\ne S$ 인 항이 모두 $0$ 이므로 $D_G\chi=(-1)^{\vert S\vert}\chi$ 다.

## 유도와 교환하는 성질

$F$ 안정 포물 부분군의 Levi 부분군 $\mathbf L$ 에 대해 Harish-Chandra 유도는 다음 등식을 만족한다[^3].

$$
D_G\circ R_{\mathbf L}^{\mathbf G}=R_{\mathbf L}^{\mathbf G}\circ D_L
$$

Lusztig 유도로 넓히면 우변에 부호 $\varepsilon_{\mathbf G}\varepsilon_{\mathbf L}$ 이 곱해진다. $\mathbf L$ 이 극대 원환면 $\mathbf T$ 이면 $D_T$ 는 항등이므로, [Deligne–Lusztig 지표](deligne-lusztig-theory.md)에 대해 $D_GR_{\mathbf T}^\theta=\varepsilon_{\mathbf G}\varepsilon_{\mathbf T}R_{\mathbf T}^\theta$ 가 성립한다.

## 차원

기약 지표 $\chi$ 와 $\chi^\ast=\pm D_G\chi$ 의 차원은 $p$ 와 서로소인 부분이 같다[^3]. $\mathrm{GL}(2,\mathbb F_q)$ 의 $1$ 과 $\mathrm{St}$ 는 차원이 $1$ 과 $q$ 이고, $p$ 와 서로소인 부분은 둘 다 $1$ 이다.

# 활용

- [멱단 지표](unipotent-characters.md)의 계산. $\mathrm{GL}(n)$ 에서 $D_G$ 는 분할 $\lambda$ 의 멱단 지표를 전치 분할 $\lambda'$ 의 멱단 지표로 보낸다. 그래서 차원 공식의 $q$ 거듭제곱 부분만 바뀌고 나머지는 같다.
- Hecke 대수와 맺는 대응. 한 Harish-Chandra 계열 안에서 $D_G$ 는 그 계열의 Hecke 대수의 기약표현에 부호 지표를 곱하는 뒤틀기와 대응한다[^2].

[^1]: D. Alvis, "The duality operation in the character ring of a finite Chevalley group", *Bulletin of the American Mathematical Society* 1 (1979), 907–911.

[^2]: C. W. Curtis, "Truncation and duality in the character ring of a finite group of Lie type", *Journal of Algebra* 62 (1980), 320–332.

[^3]: F. Digne, J. Michel, *Representations of Finite Groups of Lie Type*, London Mathematical Society Student Texts 21, Cambridge University Press, 1991.

# 연관 문서

## 선수지식

- [Harish-Chandra 유도](harish-chandra-induction.md)
- [Steinberg 표현](steinberg-representation.md)

## 더 알아보기

아직 연결한 문서가 없다.

#group_theory #algebra
