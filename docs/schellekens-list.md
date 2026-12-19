# Schellekens 목록

# 개요

**Schellekens 목록(Schellekens list)** 은 중심전하(central charge) 24 인 홀로모픽 VOA(vertex operator algebra) 의 무게 1 부분이 가질 수 있는 [Lie 대수](lie-algebras.md) 구조 71 가지의 목록이다. 기약 가군이 자기 자신뿐인 VOA 의 지표는 $q^{-1}+N+196884\thinspace q+\cdots$ 꼴로 정해지고, 남는 자유도는 무게 1 부분의 차원 $N$ 하나다. 이런 VOA 를 분류하려면 무게 1 부분에 올 수 있는 Lie 대수를 가려야 한다. Schellekens 는 지표의 모듈러 변환에서 나오는 조합적 제약으로 그 후보를 71 가지로 줄였다.

# 직관

[Zhu 대수](zhu-algebra.md)를 쓴 Zhu 의 정리에 따라 $C_2$ 여유한 유리 VOA 의 지표들은 [모듈러 형식](modular-forms.md)처럼 $\mathrm{SL}(2,\mathbb Z)$ 아래에서 서로 섞인다. 기약가군이 자기 자신뿐인 VOA 는 지표가 하나뿐이므로 $\mathrm{SL}(2,\mathbb Z)$ 작용 아래 자기 자신의 상수배로 간다. 지표는 $q^{-c/24}$ 로 시작하고 $T\colon\tau\mapsto\tau+1$ 은 그 앞 계수에 $e^{-2\pi ic/24}$ 를 곱한다. 이 상수배들이 $\mathrm{SL}(2,\mathbb Z)$ 의 1 차원 표현을 이루어야 한다는 조건에서 $c$ 가 $8$ 의 배수라는 것이 나온다. 아래 표는 $c=8,16,24$ 에서 홀로모픽 VOA 의 개수다.

| c | 홀로모픽 VOA 의 개수 | 대응하는 격자 |
|---|---|---|
| $8$ | 1 | $E_8$ |
| $16$ | 2 | $E_8^2$ 와 $D_{16}^+$ |
| $24$ | 71 (예상, 70 개 확정) | [Niemeier 격자](niemeier-lattices.md) 24 개 |

격자 쪽 개수 1, 2, 24 와 VOA 쪽 개수 1, 2, 71 이 $c=24$ 에서 갈라지고, 격자 VOA 가 아닌 홀로모픽 VOA 가 이 차원에서 처음 나타난다. 그 대표가 괴물 달빛 가군이다. $c=24$ 의 지표는 $q^{-1}$ 에서 시작하는 정칙 모듈러 불변 함수이므로 $j(\tau)$ 에 상수를 더한 꼴이고, 상수항을 $N$ 이라 두면 $q^1$ 계수가 $196884$ 로 정해진다. 남은 자유도는 정수 $N=\dim V_1$ 하나이고 $V_1$ 이 벡터공간이 아니라 Lie 대수이므로, 분류할 대상이 차원 $N$ 의 Lie 대수 가운데 무엇이 가능한지로 바뀌어 유한한 조합 문제가 된다.

# 정의

## 홀로모픽 VOA

VOA $V$ 가 $C_2$ 여유한 유리 VOA 이고 기약 $V$ 가군이 $V$ 자신뿐이면 **홀로모픽(holomorphic)** 이라 한다. 자기쌍대(self-dual)라고도 한다.

$E_8$ 격자의 격자 VOA $V_{E_8}$ 은 기약가군이 격자의 쌍대 몫 $E_8^\ast/E_8$ 의 원소마다 하나씩이고, $E_8$ 이 자기쌍대이므로 자기 자신 하나뿐이다. $V_{E_8}$ 은 $c=8$ 인 홀로모픽 VOA 다.

## 무게 1 Lie 대수

$V_1$ 에 $\lbrack a,b\rbrack=a_{(0)}b$ 로 Lie 괄호를, $\langle a,b\rangle=a_{(1)}b\in V_0=\mathbb C$ 로 불변 쌍선형 형식을 준다. 이 Lie 대수를 $V$ 의 **무게 1 Lie 대수(weight one Lie algebra)** 라 한다.

격자 VOA $V_L$ 에서 $V_1$ 은 $L\otimes\mathbb C$ 인 Cartan 부분 $\mathfrak h$ 와 길이 제곱 $2$ 인 격자 벡터 $\alpha$ 마다 하나인 $e^\alpha$ 로 펼쳐진다. [Leech 격자](leech-lattice.md)에는 길이 제곱 $2$ 인 벡터가 없으므로 $V_1=\mathfrak h$ 는 $24$ 차원 아벨 Lie 대수다.

## Schellekens 목록

$c=24$ 홀로모픽 $V$ 의 $V_1$ 이 단순 성분 $\mathfrak g_i$ 로 갈리고 각 성분이 레벨 $k_i$ 의 아핀 VOA $L_{\mathfrak g_i}(k_i)$ 를 생성할 때, 쌍 $(\mathfrak g_i,k_i)$ 들의 모임을 $V$ 의 **타입(type)** 이라 한다. **Schellekens 목록** 은 $c=24$ 홀로모픽 VOA 가 가질 수 있는 타입 71 가지의 표다(Schellekens, 1993)[^1]. $V_1=0$ 인 경우, $V_1$ 이 아벨 $24$ 차원인 경우(Leech 격자 VOA), 반단순인 경우 69 가지로 나뉜다.

근계가 $A_1^{24}$ 인 Niemeier 격자의 격자 VOA 는 $V_1$ 이 $\mathfrak{sl}(2)$ 스물네 개의 합이고 각 레벨이 $1$ 이므로 타입이 $(A_1,1)^{24}$ 다.

# 성질

## 무게 1 Lie 대수의 구조

$V$ 가 $c=24$ 홀로모픽이면 $V_1$ 은 환원적이고, 단순 성분마다 양의 정수 레벨이 정해져 아핀 VOA 를 이룬다. 이 아핀 VOA 들의 텐서곱이 $V$ 의 부분 VOA 가 되어 다음 포함관계가 성립한다.

$$
\bigotimes L_{\mathfrak g_i}(k_i)\thickspace\subseteq\thickspace V
$$

텐서곱은 단순 성분 $i$ 전체에 걸친다. 홀로모픽 VOA 의 [모듈러 텐서범주](modular-tensor-categories.md)는 자명하고 지표가 하나다. 물리에서는 진공이 하나뿐인 유리 등각장론에 해당한다.

## 분류 정리의 현재 상태

- 존재. 71 개 타입 각각에 대해 실제 VOA 가 구성됐다. 격자 VOA, 오비폴드, 단순전류 확대, 역오비폴드 등을 조합한다.
- 유일성. $V_1\ne0$ 인 70 개에 대해 타입이 VOA 를 동형까지 결정한다. Höhn, Möller, Lam, van Ekeren–Möller–Scheithauer 등의 일련의 작업으로 2020 년경 완결됐다.
- $V_1=0$ 인 경우. $V_1=0$ 인 홀로모픽 $c=24$ VOA 가 $V^\natural$ 뿐이라는 Frenkel–Lepowsky–Meurman 추측은 증명되지 않았다[^2].

## 레벨과 dual Coxeter 수의 비

$V_1$ 을 단순 성분 $\mathfrak g_i$ 들의 직합으로 쪼개면 성분마다 레벨 $k_i$ 의 아핀 VOA $L_{\mathfrak g_i}(k_i)$ 가 나오고, $h^\vee_i$ 를 $\mathfrak g_i$ 의 dual Coxeter 수라 한다.

$V$ 가 $c=24$ 홀로모픽이고 $V_1$ 이 반단순이면, 모든 $i$ 에 대해 다음 등식이 성립한다.

$$
\frac{h^\vee_i}{k_i}=\frac{\dim V_1-24}{24}
$$

좌변은 성분마다 다를 수 있고 우변은 $V_1$ 전체로 정해지므로 성분들이 서로 맞물린다. 한 성분의 Lie 대수 종류와 레벨을 고르면 비율이 정해지고 나머지 성분의 선택이 그 값에 묶이므로, 가능한 타입이 유한 개로 줄어든다. $(A_1,1)^{24}$ 에서는 좌변이 $2/1$, 우변이 $(72-24)/24=2$ 로 맞는다.

## 지표 밖의 제약

지표가 $J+N$ 으로 고정되어도 $N$ 이 같은 서로 다른 VOA 가 있다. 목록에는 같은 $\dim V_1$ 을 갖는 타입이 여럿 있다. 지표는 무게별 차원만 보고 Lie 대수 구조를 보지 못한다. 분류에는 위의 $h^\vee/k$ 관계식과 아래 조건이 더 필요하다.

- 각 아핀 부분 VOA 의 지표를 $V$ 의 지표로 전개할 때 중복도가 음이 아닌 정수여야 한다.
- 부분 VOA 의 정류자(commutant)가 다시 VOA 이므로 그 중심전하가 $0\le c'\le24$ 를 만족해야 한다.
- 레벨 $k_i$ 는 정수이고 $\mathfrak g_i$ 의 종류에 따라 허용 범위가 제한된다.

Schellekens 는 이 조건들을 계산기로 훑어 71 개를 남겼다. 원래 논문의 논법에는 물리적 직관에 기댄 부분이 있었고 수학적으로 다시 세우는 데 시간이 걸렸다.

## 구성적 존재 증명

목록의 각 항목은 아래 도식으로 만든다.

1. 적당한 Niemeier 격자 $L$ 에서 격자 VOA $V_L$ 을 만든다. $L$ 의 근이 $r$ 개면 $V_L$ 의 무게 1 부분의 차원은 $24+r$ 이고 근계가 그 Lie 대수를 준다.
2. 유한군 $G\subset\mathrm{Aut}(V_L)$ 를 잡아 오비폴드 $V_L^G$ 를 취하고, 꼬인 가군들을 더해 확대한다.
3. 나온 VOA 의 $V_1$ 을 계산해 목표 타입과 맞는지 확인한다.

van Ekeren, Möller, Scheithauer 는 홀로모픽 VOA 의 순환 오비폴드 구성이 다시 홀로모픽 VOA 를 준다는 것을 증명했고, 이 정리가 위 절차의 근거다. 그 증명은 모듈러 불변성의 정밀한 형태를 쓴다. 71 개를 채우는 데 여러 위수의 순환 오비폴드가 쓰였다.

## 달빛 가군의 위치

$V^\natural$ 은 목록에서 $V_1=0$ 인 유일한 항목이다. $V_1=0$ 이므로 자기동형군이 아핀 대칭에서 오지 않고 유한 단순군이 통째로 나타날 수 있다. $\mathrm{Aut}(V^\natural)=\mathbb M$ 이 괴물군이고 지표가 $J(\tau)$ 라는 사실에서 [괴물 달빛](monstrous-moonshine.md)이 나온다. $V_1$ 을 없애면 대칭이 최대가 되는 구도는 Leech 격자가 근을 갖지 않아 Conway 군을 얻는 것과 같다.

## 더 높은 중심전하

$c=32$ 에서는 짝수 자기쌍대 격자만 해도 십억 개가 넘어 분류가 현실적으로 불가능하다. $c=24$ 가 분류가 가능한 마지막 값이고, 이 목록이 $E_8$ 과 Leech 격자와 산재 단순군과 같은 예외적 대상의 표가 된다.

# 활용

## 끈이론에서 해석

끈이론에서 $c=24$ 홀로모픽 이론은 26 차원 보손 끈의 가로 방향 24 개 자유도를 대신하는 내부 이론으로 쓰인다. 71 개 목록이 그 이론이 가질 수 있는 게이지 대칭의 표이고 각 항목의 $V_1$ 이 게이지군의 Lie 대수다.

## 모듈러 텐서범주 쪽의 대응물

홀로모픽 VOA 는 자명한 모듈러 텐서범주를 주지만 그 안의 부분 VOA, 곧 아핀 VOA 들의 텐서곱은 자명하지 않은 범주를 준다. $V$ 의 존재는 그 범주 안에 특정한 라그랑주 대수가 있다는 뜻이고, 범주론 쪽에서 목록의 항목을 검증할 수 있다.

## 새로운 달빛의 원천

$V^\natural$ 밖의 항목들도 자기동형군을 갖고, 그 군의 원소에 대한 꼬인 지표가 모듈러 함수를 준다. Niemeier 격자 24 개에 하나씩 달빛을 맞춘 [Umbral moonshine](umbral-moonshine.md) 처럼, 이 표와 같은 배경에서 이후의 달빛 현상들이 발견됐다.

[^1]: A. N. Schellekens, *Meromorphic c=24 conformal field theories*, Comm. Math. Phys. **153** (1993), 159–185. 수학적 재구성과 유일성 완결은 G. Höhn, *On the genus of the moonshine module* (2017), J. van Ekeren, S. Möller, N. Scheithauer, *Construction and classification of holomorphic vertex operator algebras*, J. reine angew. Math. **759** (2020), C. H. Lam 등의 일련의 논문에 걸쳐 있다.

[^2]: I. Frenkel, J. Lepowsky, A. Meurman, *Vertex Operator Algebras and the Monster*, Academic Press (1988). 서문이 V♮ 의 유일성을 추측으로 제기한다.

# 연관 문서

## 선수지식

- [Zhu 대수](zhu-algebra.md)
- [Niemeier 격자](niemeier-lattices.md)

## 더 알아보기

아직 연결한 문서가 없다.

#algebra #combinatorics #complex_analysis
