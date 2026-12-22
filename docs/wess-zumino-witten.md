# Wess–Zumino–Witten 모형

# 개요

**Wess–Zumino–Witten 모형(Wess–Zumino–Witten model, WZW model)** 은 곡면의 각 점에 콤팩트 [Lie 군](lie-groups.md)의 원소를 붙인 장을 다루는 2 차원 장론으로, 정수 $k$ 를 정하면 [군의 표현](group-representations.md) 가운데 유한 개만 남긴다. $\mathrm{SU}(2)$ 의 기약표현은 스핀 $0,\tfrac12,1,\tfrac32,\dots$ 로 끝없이 있지만, $k=1$ 인 모형에서는 스핀 $0$ 과 $\tfrac12$ 만 남고 보통은 $\tfrac12\otimes\tfrac12=0\oplus1$ 인 곱이 $0$ 하나로 잘린다. 표현이 유한 개라서 곡면 위의 상태 공간이 유한 차원이 되고, 그 차원과 곱 규칙을 계산할 수 있다. 모형은 [Chern–Simons 이론](chern-simons.md)의 작용이 경계 곡면에 남기는 항에서 나오며, 이 대응으로 3 차원 다양체의 불변량을 곡면 위의 계산으로 구한다.

# 직관

Chern–Simons 이론의 작용은 게이지 불변이 아니다. 닫힌 3 다양체에서는 게이지 변환에 따른 변화가 $2\pi\mathbb Z$ 라서 $e^{iS}$ 가 불변이고, 레벨 $k$ 의 정수성이 거기서 나왔다. 3 다양체에 경계가 있으면 변화량에 경계 적분 항이 남고 그 항은 사라지지 않는다.

$$
M=\text{3 다양체},\quad \partial M=\Sigma \ \Longrightarrow\ \delta_{\text{gauge}}S_{\mathrm{CS}}\big|\_{\Sigma}\ne0
$$

남은 항을 경계 곡면 $\Sigma$ 위의 2 차원 장론의 작용으로 쓴 것이 WZW 모형이다. 게이지 변환 가운데 경계에서 항등원인 것만이 물리적 상태를 바꾸지 않고, 경계에서 움직이는 변환은 상태를 바꾼다.

$$
\mathcal G_{\text{진짜 게이지}}=\lbrace g:g|\_\Sigma=1\rbrace,\qquad
\frac{\mathcal G_{\text{전체}}}{\mathcal G_{\text{진짜 게이지}}}=\mathrm{Map}(\Sigma,G)
$$

몫으로 남는 $\Sigma$ 위의 $G$ 값 함수 $g:\Sigma\to G$ 가 WZW 모형의 장이다. $\Sigma$ 를 시간 방향과 원 방향으로 가르면 한 시각의 장은 원에서 $G$ 로 가는 사상, 곧 루프군(loop group)의 원소다. 루프군의 [Lie 대수](lie-algebras.md)에 중심을 더한 것이 [아핀 Lie 대수](affine-lie-algebras.md)이고, 이것이 모형의 대칭이 된다. 벌크에 국소 자유도가 없는 이론이 경계에 루프군만큼의 자유도를 남기며, 양자 Hall 계에서 벌크에 틈이 있고 가장자리에 무질량 모드가 도는 현상이 같은 구조다.

Lie 대수 $\mathfrak{su}(2)$ 의 기약표현은 스핀마다 하나씩 무한히 많지만 레벨을 $k$ 로 고정하면 스핀 $j\le k/2$ 인 $k+1$ 개만 남는다. 표가 Chern–Simons 쪽과 WZW 쪽의 자료를 맞세운다.

| 3 차원 Chern–Simons | 2 차원 WZW |
|---|---|
| 레벨 k | 아핀 Lie 대수의 레벨 k |
| Σ 에 붙는 [Hilbert 공간](hilbert-spaces.md) | Σ 위의 공형 블록 공간 |
| Wilson 선의 라벨 | 레벨 k 적분가능 표현 |
| 선을 합치는 규칙 | 융합 규칙 |

# 정의

## Wess–Zumino 항

WZW 작용에는 2 차원 적분으로 쓸 수 없는 항이 있다. **Wess–Zumino 항(Wess–Zumino term)** 은 $\Sigma$ 를 경계로 하는 3 차원 $B$ 와 $g$ 의 연장 $\tilde g:B\to G$ 로 쓴다.

$$
\Gamma(g)=\frac{1}{24\pi}\int_B \mathrm{tr}\big(\tilde g^{-1}d\tilde g\big)^3
$$

$\mathrm{tr}$ 는 최고근(highest root)의 길이 제곱이 $2$ 가 되게 정규화한 불변 [이차형식](quadratic-forms.md)이다. 두 연장 $B,B'$ 를 붙이면 닫힌 3 다양체가 되고 그 위의 적분은 $\pi_3(G)=\mathbb Z$ 의 원소를 세는 정수의 $2\pi$ 배다. $\Gamma$ 는 $2\pi\mathbb Z$ 만큼 모호하므로 $e^{ik\Gamma}$ 가 잘 정의되려면 $k\in\mathbb Z$ 여야 한다. Chern–Simons 쪽의 큰 게이지 변환이 레벨에 요구하던 정수성과 같은 $\pi_3(G)=\mathbb Z$ 에서 나온다.

## 작용

콤팩트 단순 Lie 군 $G$ 와 정수 $k$ 에 대해 장 $g:\Sigma\to G$ 의 **WZW 작용(WZW action)** 은 다음이다.

$$
S_k(g)=\frac{k}{16\pi}\int_\Sigma\mathrm{tr}\big(g^{-1}\partial^\mu g\thinspace g^{-1}\partial_\mu g\big)\thinspace d^2x\thickspace+\thickspace k\thinspace\Gamma(g)
$$

첫 항만 있으면 주 키랄 시그마 모형(principal chiral sigma model)이다. 정수 $k$ 를 이 모형의 **레벨(level)** 이라 하고, $G=\mathrm{SU}(2)$, $k=1$ 인 모형을 $\mathrm{SU}(2)\_1$ WZW 모형이라 쓴다.

## 아핀 대칭과 레벨

모형의 대칭인 아핀 Lie 대수 $\hat{\mathfrak g}$ 는 루프대수 $\mathfrak g\otimes\mathbb C\lbrack t,t^{-1}\rbrack$ 에 중심원소 $K$ 를 더한 대수이고, 생성원 $J^a_m=T^a\otimes t^m$ 의 괄호는 다음이다.

$$
\lbrack J^a_m,J^b_n\rbrack=f^{ab}{}\_c\thinspace J^c_{m+n}+m\thinspace\delta^{ab}\delta_{m+n,0}\thinspace K
$$

$f^{ab}{}\_c$ 는 $\mathfrak g$ 의 구조상수다. 레벨 $k$ 인 WZW 모형의 상태 공간에서는 $K$ 가 스칼라 $k$ 로 작용한다. $\mathrm{SU}(2)\_1$ 모형에서 $\lbrack J^3_1,J^3_{-1}\rbrack$ 은 $K$ 항만 남아 스칼라 $1$ 이다.

## 적분가능 표현과 융합 규칙

레벨 $k$ 에서 $\langle\lambda,\theta^\vee\rangle\le k$ 인 지배적 무게(dominant weight) $\lambda$ 를 **적분가능(integrable)** 이라 하고, 그 [최고무게 가군](highest-weight-modules.md)들이 이 모형의 1 차 장(primary field) 목록이다. $\theta$ 는 최고근이다. $\mathfrak{su}(2)$ 에서 스핀 $j$ 는 $\langle\lambda,\theta^\vee\rangle=2j$ 이므로 레벨 $1$ 의 적분가능 표현은 $j=0$ 과 $j=\tfrac12$ 두 개다.

1 차 장의 곱을 이 유한 목록 안에서 분해한 것이 **융합 규칙(fusion rule)** 이고, 계수 $N_{ij}^{\thickspace l}$ 은 음이 아닌 정수다.

$$
\phi_i\times\phi_j=\sum_l N_{ij}^{\thickspace l}\thinspace\phi_l
$$

$\mathfrak{su}(2)\_k$ 에서는 스핀 덧셈에 상한이 하나 더 붙는다. 합은 $j$ 가 $1$ 씩 커지는 값에 대한 것이다.

$$
j_1\times j_2=\sum_{j=|j_1-j_2|}^{\min(j_1+j_2,\thickspace k-j_1-j_2)}j
$$

$k=1$, $j_1=j_2=\tfrac12$ 이면 상한이 $\min(1,0)=0$ 이라 $\tfrac12\times\tfrac12=0$ 이다. $k=2$ 이면 $\tfrac12\times\tfrac12=0+1$ 이고 $1\times1=0$ 이다.

## 공형 블록

$\Sigma$ 위의 상관함수는 정칙 조각과 반정칙 조각의 쌍선형 결합이다. 점 $p_1,\dots,p_n$ 에 적분가능 표현 $\lambda_1,\dots,\lambda_n$ 을 붙였을 때 정칙 조각들이 이루는 유한차원 공간을 **공형 블록(conformal block)** 공간 $\mathcal V(\Sigma;\lambda_1,\dots,\lambda_n)$ 이라 한다. 구면의 세 점에 $\mathrm{SU}(2)\_1$ 의 라벨 $\tfrac12,\tfrac12,0$ 을 붙이면 블록 공간의 차원은 융합 계수 $N_{\frac12\frac12}^{\thickspace 0}=1$ 이다.

# 성질

## 등각불변성과 흐름

작용의 두 항의 계수 비가 위와 같을 때만 베타 함수(beta function)가 $0$ 이 되어 모형이 등각장론(conformal field theory)이 된다. 그때 운동방정식이 $\partial_{\bar z}(g^{-1}\partial_z g)=0$ 으로 정리되어 흐름

$$
J(z)=-k\thinspace\partial_z g\thinspace g^{-1},\qquad \bar J(\bar z)=k\thinspace g^{-1}\partial_{\bar z}g
$$

가 각각 정칙과 반정칙이 된다. $J(z)$ 의 Laurent 계수 $J^a_m$ 이 아핀 Lie 대수의 괄호를 레벨 $k$ 로 만족하고, $\bar J$ 도 독립인 또 하나의 아핀 대칭을 준다.

## Sugawara 구성

에너지–운동량 텐서는 흐름의 이차식으로 만든다. 이것이 Sugawara 구성(Sugawara construction)이다.

$$
T(z)=\frac{1}{2(k+h^\vee)}\sum_a :J^aJ^a:(z),\qquad
c=\frac{k\thinspace\dim\mathfrak g}{k+h^\vee}
$$

$h^\vee$ 는 쌍대 Coxeter 수(dual Coxeter number)이고, $T(z)$ 의 계수들은 중심전하 $c$ 인 [Virasoro 대수](virasoro-algebra.md)를 이룬다. 분모의 $k+h^\vee$ 가 Chern–Simons 의 이동된 레벨과 같은 양이고, 양자 불변량 공식의 $q=e^{2\pi i/(k+h^\vee)}$ 가 여기서 온다. $\mathfrak{su}(2)$ 에서는 $h^\vee=2$, $\dim\mathfrak g=3$ 이라 $c=3k/(k+2)$ 이고 $k=1$ 에서 $c=1$ 이다.

## 유니터리성의 절단

아핀 대수 $\hat{\mathfrak g}$ 의 레벨 $k$ 최고무게 표현이 유니터리이려면 최고무게 $\lambda$ 가 $\langle\lambda,\theta^\vee\rangle\le k$ 를 만족해야 한다.

$\langle\lambda,\theta^\vee\rangle\gt k$ 이면 Verma [가군](modules.md)(Verma module) 안에 노름이 음인 벡터가 나타나 유니터리 표현이 남지 않는다. 좌변이 음이 아닌 정수들의 유계 조합이므로 해가 유한개이고, $\mathfrak{su}(2)$ 에서는 $2j\le k$ 라서 목록이 $j=0,\tfrac12,\dots,\tfrac k2$ 로 $k+1$ 개다. 이 유한 목록이 Chern–Simons Wilson 선의 라벨 목록이다.

## 벌크–경계 대응

Chern–Simons 이론이 곡면 $\Sigma$ (Wilson 선이 뚫고 지나간 점들에 라벨 $\lambda_i$ 가 붙은)에 붙이는 Hilbert 공간은 같은 자료의 WZW 공형 블록 공간과 표준적으로 동형이다. 이 동형을 벌크–경계 대응(bulk–boundary correspondence)이라 한다.

3 다양체를 손잡이체 둘로 가르면 각 조각이 그 Hilbert 공간의 벡터를 주고, 둘을 붙이는 사상이 [모듈러 군](modular-group.md)의 작용이 된다. [Reshetikhin–Turaev](reshetikhin-turaev.md) 불변량은 이 구성을 [모듈러 텐서범주](modular-tensor-categories.md)로 쓴 것이고, 결과는 3 차원 [위상 양자장론](topological-quantum-field-theory.md)이다.

## Verlinde 공식

Verlinde 공식(Verlinde formula)에 따르면 융합 계수는

$$
N_{ij}^{\thickspace l}=\sum_{m}\frac{S_{im}S_{jm}S^\ast\_{lm}}{S_{0m}}
$$

이고, 종수 $g$ 곡면의 블록 차원은 $\dim\mathcal V_g=\sum_m(S_{0m})^{2-2g}$ 이다.

$S$ 는 지표의 모듈러 변환 $\tau\mapsto-1/\tau$ 를 나타내는 [행렬](matrices.md)이다. $\mathfrak{su}(2)\_k$ 에서 라벨 $a=2j$ 에 대해 다음이다.

$$
S_{ab}=\sqrt{\frac{2}{k+2}}\thinspace\sin\frac{\pi(a+1)(b+1)}{k+2}
$$

$k=1$ 이면 $S_{00}=S_{01}=1/\sqrt2$, $S_{11}=-1/\sqrt2$ 이고, 블록 차원은 $\dim\mathcal V_g=2\cdot(1/\sqrt2)^{2-2g}=2^g$ 이다. [원환면](torus.md)($g=1$)에서는 적분가능 표현의 개수 $2$ 와 같다.

$S_{a0}/S_{00}$ 을 양자차원(quantum dimension)이라 한다. $\mathfrak{su}(2)\_k$ 에서 $a=1$ 의 양자차원은

$$
d_{1}=\frac{\sin(2\pi/(k+2))}{\sin(\pi/(k+2))}=2\cos\frac{\pi}{k+2}
$$

이고 $k=1,2,3$ 에서 각각 $1$, $\sqrt2$, 황금비다. 양자차원이 $1$ 보다 큰 라벨은 융합 결과가 하나로 정해지지 않는 라벨이고, 그 라벨에 대응하는 [애니온](anyons.md)은 비가환 애니온(non-Abelian anyon)이다. $k=2$ 에서 $\tfrac12\times\tfrac12=0+1$ 로 결과가 둘인 것이 그 예다.

## 대응 사전

| 2 차원의 사실 | 3 차원에서의 의미 |
|---|---|
| 지표의 모듈러 S 변환 | 고체 원환면의 두 순환을 맞바꾸는 사상류 |
| 융합 규칙의 결합법칙 | Wilson 선을 합치는 순서 무관 |
| 1 차 장의 유한 목록 | 불변량이 유한합으로 계산됨 |
| 널 벡터에 의한 절단 | 레벨 k 에서 q 가 1 의 거듭제곱근 |

마지막 줄에서 $q=e^{2\pi i/(k+h^\vee)}$ 가 1 의 거듭제곱근이라는 것과 표현이 유한개라는 것이 같은 사실이며, [양자군](quantum-groups.md) $U_q(\mathfrak g)$ 의 절단 현상도 같다.

# 활용

- 레벨 1. $G=\mathrm{SU}(N)$ 의 레벨 1 에서는 적분가능 표현이 $N$ 개뿐이고 모두 양자차원 1 이며 $c=N-1$ 이다. 이 모형은 근격자로 콤팩트화한 자유 보손(free boson) $N-1$ 개의 이론과 같고, 같은 구성을 다른 짝수 격자에 적용하면 [정점작용소대수](vertex-operator-algebras.md)의 격자 구성이 된다.
- 위상적 양자계산. WZW 의 융합 규칙이 애니온의 융합 규칙이고, 땋임이 공형 블록 위의 모노드로미로 실현된다.
- [기하학적 Langlands 강령](geometric-langlands.md). 임계 레벨(critical level) $k=-h^\vee$ 에서 Sugawara 구성의 분모가 0 이 되어 Virasoro 대칭이 사라지고 큰 가환 대수가 나타난다. 기하학적 Langlands 대응의 한 구성은 이 레벨의 아핀 대수 표현을 사용한다.
- [모듈러 형식](modular-forms.md). 적분가능 표현의 지표가 무게 0 의 벡터값 모듈러 형식이고, 그 $S$ 변환 행렬이 Verlinde 공식에 들어간다.

# 연관 문서

## 선수지식

- [Chern–Simons 이론](chern-simons.md)
- [Lie 대수](lie-algebras.md)
- [아핀 Lie 대수](affine-lie-algebras.md)

## 더 알아보기

아직 연결한 문서가 없다.

#differential_geometry #algebra #category_theory #group_theory
