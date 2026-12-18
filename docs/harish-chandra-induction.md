# Harish-Chandra 유도

# 개요

**Harish-Chandra 유도(Harish-Chandra induction)** 는 유한 Lie 형 군의 표현을 그 안의 더 작은 같은 종류의 군, 곧 Levi 부분군의 표현에서 만드는 방법이다. $\mathrm{GL}(4,\mathbb F_q)$ 의 표현을 찾을 때, 대각에 $2\times 2$ 블록 두 개를 둔 행렬의 군 $\mathrm{GL}(2,\mathbb F_q)\times\mathrm{GL}(2,\mathbb F_q)$ 의 표현을 알면 그것으로 $\mathrm{GL}(4,\mathbb F_q)$ 의 표현을 만들 수 있다. Harish-Chandra 유도는 블록 상삼각행렬의 군을 거쳐 유도하고, 이 방법으로 얻지 못하는 표현을 첨점 표현이라 불러 기약표현 전체를 첨점 표현에서 시작하는 계열로 나눈다.

# 직관

$G=\mathrm{GL}(n,\mathbb F_q)$ 에서 $n=n_1+n_2$ 로 나누고, 왼쪽 위에 $n_1\times n_1$ 블록, 오른쪽 아래에 $n_2\times n_2$ 블록, 왼쪽 아래가 $0$ 인 행렬의 군을 $P$ 라 하자. $P$ 의 원소에서 두 대각 블록을 뽑는 사상은 $P$ 에서 $L=\mathrm{GL}(n_1,\mathbb F_q)\times\mathrm{GL}(n_2,\mathbb F_q)$ 로 가는 준동형이고, 그 핵 $U$ 는 대각 블록이 단위행렬인 원소들이다.

$L$ 의 표현 $\psi$ 를 이 준동형으로 $P$ 의 표현으로 당기고 $G$ 로 [유도](induced-representations.md)한다. $n_1=n_2=1$ 이면 $L$ 은 대각행렬의 군이고, 이것은 [Deligne–Lusztig 이론](deligne-lusztig-theory.md)에서 차원 $q+1$ 인 표현을 만든 유도다.

$\mathrm{GL}(2,\mathbb F_q)$ 의 차원 $q-1$ 인 표현은 대각행렬의 군에서 이렇게 유도한 어느 표현에도 들지 않는다. $\mathrm{GL}(2,\mathbb F_q)$ 의 진부분 Levi 부분군은 대각행렬의 군뿐이므로, 이 표현은 더 작은 Levi 부분군에서 오지 않는다.

# 정의

## Levi 분해

$\mathbf G$ 는 연결 환원적 [대수군](algebraic-groups.md), $F$ 는 Frobenius 사상이다. $F$ 안정 포물 부분군 $\mathbf P$ 는 반직곱 $\mathbf P=\mathbf L\ltimes\mathbf U$ 로 쓰이고, $\mathbf U$ 는 $\mathbf P$ 의 멱단 근기, $\mathbf L$ 은 $F$ 안정 Levi 부분군(Levi subgroup)이다. 직관 절의 $P,L,U$ 가 $\mathbf P^F,\mathbf L^F,\mathbf U^F$ 이다.

## 유도와 절단

$L^F$ 의 표현 $\psi$ 에 대해 **Harish-Chandra 유도** 는 다음 표현이다.

$$
R_{\mathbf L}^{\mathbf G}(\psi)=\mathop{\mathrm{Ind}}\nolimits_{\mathbf P^F}^{G^F}\bigl(\psi\circ\pi\bigr)
$$

$\pi:\mathbf P^F\to\mathbf L^F$ 는 $\mathbf U^F$ 를 핵으로 하는 사영이다. $G^F$ 의 표현 $V$ 에 대해 $\mathbf U^F$ 가 고정하는 벡터의 공간 $V^{\mathbf U^F}$ 에 $\mathbf L^F$ 가 작용하고, 이것을 **Harish-Chandra 절단(Harish-Chandra restriction)** ${}^\ast R_{\mathbf L}^{\mathbf G}(V)$ 라 한다.

## 첨점 표현

$G^F$ 의 기약표현 $V$ 가 모든 진부분 $F$ 안정 Levi 부분군 $\mathbf L$ 에 대해 ${}^\ast R_{\mathbf L}^{\mathbf G}(V)=0$ 을 만족하면 **첨점 표현(cuspidal representation)** 이라 한다. 곧 진부분 포물 부분군의 멱단 근기가 고정하는 $0$ 이 아닌 벡터가 없는 표현이다.

$\mathrm{GL}(2,\mathbb F_q)$ 의 첨점 표현은 직관 절의 차원 $q-1$ 인 표현들이고, 개수는 $q(q-1)/2$ 이다.

# 성질

## 수반성

$R_{\mathbf L}^{\mathbf G}$ 와 ${}^\ast R_{\mathbf L}^{\mathbf G}$ 는 서로 수반이고, 다음 등식이 성립한다.

$$
\langle R_{\mathbf L}^{\mathbf G}\psi,\chi\rangle_{G^F}=\langle\psi,{}^\ast R_{\mathbf L}^{\mathbf G}\chi\rangle_{L^F}
$$

이 등식은 $\mathrm{Ind}$ 의 Frobenius 상호법칙에 $\mathbf U^F$ 고정 벡터의 성질을 합쳐 얻는다. 그래서 기약표현 $\chi$ 가 $R_{\mathbf L}^{\mathbf G}\psi$ 의 성분일 필요충분조건은 $\psi$ 가 ${}^\ast R_{\mathbf L}^{\mathbf G}\chi$ 의 성분이라는 것이다.

## 포물 부분군의 선택과 무관함

$R_{\mathbf L}^{\mathbf G}$ 는 $\mathbf L$ 을 Levi 부분군으로 갖는 $F$ 안정 포물 부분군 $\mathbf P$ 의 선택에 의존하지 않는다[^1]. 직관 절에서 왼쪽 아래 대신 오른쪽 위가 $0$ 인 블록 행렬의 군으로 유도해도 같은 표현이 나온다.

## Harish-Chandra 계열

$G^F$ 의 기약표현 $\chi$ 마다, $\chi$ 가 $R_{\mathbf L}^{\mathbf G}\psi$ 의 성분이 되는 쌍 $(\mathbf L,\psi)$ 가 있고 $\psi$ 는 $\mathbf L^F$ 의 첨점 표현이다. 이 쌍은 $G^F$ 켤레를 빼면 유일하다[^2]. 같은 쌍에서 오는 기약표현의 모임을 Harish-Chandra 계열(Harish-Chandra series)이라 한다.

$\mathrm{GL}(2,\mathbb F_q)$ 의 기약표현은 대각행렬 군의 지표에서 오는 주계열과, $\mathbf L=\mathbf G$ 인 첨점 표현으로 나뉜다. $\mathrm{GL}(2,\mathbb F_3)$ 에서는 앞의 것이 $5$ 개, 뒤의 것이 $3$ 개다.

## 자기준동형 대수

$R_{\mathbf L}^{\mathbf G}\psi$ 의 자기준동형 대수는 $\psi$ 를 고정하는 상대 [Weyl 군](weyl-groups.md) $W(\mathbf L,\psi)$ 의 Hecke 대수이고, 그 기약표현이 Harish-Chandra 계열의 원소와 대응한다[^3]. $\mathbf L$ 이 극대 원환면이고 $\psi$ 가 자명하면 이것은 [Iwahori–Hecke 대수](iwahori-hecke-algebras.md)다.

# 활용

- $\mathrm{GL}(n,\mathbb F_q)$ 의 표현론. 첨점 표현은 $\mathbb F_{q^n}^\times$ 의 일반 위치 지표의 Frobenius 궤도와 대응하고, 모든 기약표현을 첨점 표현들의 Harish-Chandra 유도의 성분으로 얻는다. Green 이 1955 년에 계산한 지표표가 이 유도를 쓴다.
- [Deligne–Lusztig 이론](deligne-lusztig-theory.md)과 맺는 관계. $\mathbf L$ 이 $F$ 안정 포물 부분군의 Levi 부분군이 아닐 때도 $R_{\mathbf L}^{\mathbf G}$ 를 정의하도록 일반화한 것이 Deligne–Lusztig 유도이고, $\mathbf L$ 이 극대 원환면이면 $R_{\mathbf T}^\theta$ 다.
- 표수 $\ell$ 의 표현. $\ell$ 이 $q$ 와 서로소이면 같은 유도와 절단이 법 $\ell$ 표현에서도 수반이고, 블록과 분해 행렬을 계열마다 계산한다.

[^1]: R. B. Howlett, G. I. Lehrer, "On Harish-Chandra induction for modules of Levi subgroups", *Journal of Algebra* 165 (1994), 172–183.

[^2]: F. Digne, J. Michel, *Representations of Finite Groups of Lie Type*, London Mathematical Society Student Texts 21, Cambridge University Press, 1991.

[^3]: R. B. Howlett, G. I. Lehrer, "Induced cuspidal representations and generalised Hecke rings", *Inventiones Mathematicae* 58 (1980), 37–64.

# 연관 문서

## 선수지식

- [유도 표현](induced-representations.md)
- [Chevalley 군](chevalley-groups.md)

## 더 알아보기

- [Alvis–Curtis 쌍대성](alvis-curtis-duality.md)

#group_theory #algebra
