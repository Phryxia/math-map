# 정점작용소대수

# 개요

**정점작용소대수(vertex operator algebra)** 는 벡터공간의 각 원소에 형식 Laurent 급수 꼴의 작용소를 대응시키는 정점 사상과 진공 벡터, 등각 벡터를 갖추고 국소성 공리를 만족하는 대수 구조다. 2 차원 등각장론에서 곡면 위 두 점에 놓인 장(field)을 곱하면 두 점이 가까워질 때 값이 발산하므로, 장들은 점별 곱셈으로 대수를 이루지 못한다. 두 장의 곱을 두 점 사이 거리의 Laurent 급수로 전개하면 각 계수가 다시 장이 된다. 정점작용소대수는 이 전개의 계수들을 무한히 많은 곱셈으로 보고 그 규칙을 공리로 삼는다.

# 직관

결합대수에서 원소 $a$ 는 왼쪽 곱셈 연산자 $L_a$ 하나를 준다. 정점작용소대수에서 원소 $a$ 는 계수 $a_{(n)}\in\mathrm{End}(V)$ 를 갖는 다음 **형식 급수**를 준다.

$$
Y(a,z)=\sum a_{(n)}z^{-n-1}
$$

합은 모든 정수 $n$ 에 걸친다. $z$ 는 수렴을 신경 쓰지 않는 형식변수다. 대응 $a\mapsto Y(a,z)$ 를 **상태-장 대응**이라 하며, 모든 장에 대응하는 상태가 있고 그 역도 성립한다는 물리의 원리를 공리로 옮긴 것이다. 각 $v\in V$ 에 대해 충분히 큰 $n$ 에서 $a_{(n)}v=0$ 을 요구하므로 $Y(a,z)v$ 는 아래로 유한한 형식 급수다.

# 정의

## 공리

**정점작용소대수(vertex operator algebra, VOA)** 는 네 쌍 $(V,Y,\mathbf 1,\omega)$ 이다.

- $V=\bigoplus_{n\in\mathbb Z}V_n$ 은 각 $V_n$ 이 유한차원이고 아래로 유한한 등급 벡터공간.
- $Y:V\to\mathrm{End}(V)\lbrack\lbrack z,z^{-1}\rbrack\rbrack$ 는 위의 급수 $Y(a,z)$ 를 주고 절단 조건을 만족한다.
- $\mathbf 1\in V_0$ 은 **진공**으로 $Y(\mathbf 1,z)=\mathrm{id}$ 이다. $Y(a,z)\mathbf 1$ 에는 $z$ 의 음의 거듭제곱이 없고, 그 상수항이 $a$ 다.
- $\omega\in V_2$ 는 **Virasoro 원소**다. $Y(\omega,z)$ 를 $L_nz^{-n-2}$ 들의 합으로 쓰면 모드 $L_n$ 이 중심전하 $c$ 의 [Virasoro 대수](virasoro-algebra.md)를 이룬다. 그 교환 관계는 다음 등식이다.

$$
\lbrack L_m,L_n\rbrack=(m-n)L_{m+n}+\frac{c}{12}m(m^2-1)\delta_{m+n,0}
$$

- $L_0$ 은 $V_n$ 위에서 $n$ 배로 작용해 등급을 주고, $L_{-1}$ 은 $Y(L_{-1}a,z)=\partial_zY(a,z)$ 로 평행이동을 준다.
- 국소성: 모든 $a,b$ 에 대해 어떤 $N$ 이 있어 $(z-w)^N\lbrack Y(a,z),Y(b,w)\rbrack=0$ 이다.

$\omega$ 를 뺀 구조를 **정점대수(vertex algebra)** 라 한다.

## 가군과 지표

$V$ [가군](modules.md) $M$ 은 상태-장 대응 $Y_M:V\to\mathrm{End}(M)\lbrack\lbrack z,z^{-1}\rbrack\rbrack$ 를 갖고 같은 항등식을 만족하는 공간이다. $L_0$ 의 [고윳값](eigenvalues.md)은 일반적으로 $h+\mathbb Z_{\ge0}$ 꼴이고 $h$ 가 **등각무게(conformal weight)** 다. $M$ 의 지표는 다음 급수다.

$$
\mathrm{ch}M(\tau)={\mathop{\mathrm{tr}}\nolimits}_Mq^{L_0-c/24}=q^{h-c/24}\sum(\dim M_{h+n})q^n
$$

합은 $n\ge0$ 에 걸친다. 지표는 등급별 차원의 [생성함수](generating-functions.md)에 $q^{h-c/24}$ 를 곱한 것이다.

기약가군이 $V$ 자신 하나뿐이면 **홀로모픽(holomorphic)** 이라 한다. 아래 격자 VOA $V_{E_8}$ 이 그 예다.

## 격자 VOA

짝수 [격자](lattices.md) $L$ 의 랭크가 $n$ 이면 $\mathfrak h=L\otimes\mathbb C$ 로 두고 중심전하 $n$ 의 다음 VOA $V_L$ 을 얻는다.

$$
V_L=S\big(\mathfrak h^-\big)\otimes\mathbb C\lbrack L\rbrack
$$

앞쪽은 Heisenberg 대수의 Fock 공간(자유 보손)으로 진공 $\mathbf 1$ 이 생성하는 [최고무게 가군](highest-weight-modules.md)이고, 뒤쪽은 격자의 [군환](group-rings.md)이다. 격자벡터 $\alpha$ 에 대응하는 장이 정점작용소이고 구조 전체의 이름이 여기서 나왔다. 그 장은 다음 식이다.

$$
Y(e^\alpha,z)=e^{\alpha}z^{\alpha_{(0)}}\exp\negthinspace\left(\sum\frac{\alpha_{(-k)}}{k}z^k\right)\exp\negthinspace\left(-\sum\frac{\alpha_{(k)}}{k}z^{-k}\right)
$$

두 합은 $k\gt 0$ 에 걸친다. 지표는 [theta 급수](theta-series.md)를 $\eta$ 의 거듭제곱으로 나눈 다음 함수다.

$$
\mathrm{ch}V_L(\tau)=\frac{\Theta_L(\tau)}{\eta(\tau)^{n}}
$$

$L=E_8$ 이면 $n=8$ 이고 $V_{E_8}$ 의 무게 $1$ 부분은 Cartan 부분 $8$ 차원과 근벡터 $240$ 개가 펼치는 $248$ 차원 공간이다.

# 성질

## 국소성의 뜻

국소성이 성립할 필요충분조건은 $Y(a,z)Y(b,w)$ 와 $Y(b,w)Y(a,z)$ 가 서로 다른 영역에서 수렴하는 같은 유리형 함수의 전개라는 것이다. 물리에서는 공간꼴로 떨어진 두 관측량이 교환한다는 요구에 해당한다.

## 지표의 정규화

보정 $-c/24$ 는 원기둥 위의 Casimir 에너지에서 나오며, 이 보정이 있어야 지표가 [모듈러 형식](modular-forms.md)처럼 변환한다. [Dedekind eta 함수](dedekind-eta-function.md)의 $q^{1/24}$ 도 같은 보정에서 나온다. $c$ 가 24 의 배수이면 $q^{-c/24}$ 가 정수 거듭제곱이 되어 지표가 $q$ 의 Laurent 급수가 된다. $L$ 이 짝수 유니모듈러면 $V_L$ 이 홀로모픽이다. 이때 랭크 $n$ 이 24 의 배수이면 지표가 $\mathrm{SL}(2,\mathbb Z)$ 의 모듈러 함수다. $n=8$ 인 $E_8$ 에서는 지표가 $E_4/\eta^8=j^{1/3}$ 이라 $\mathrm{SL}(2,\mathbb Z)$ 아래에서 1 의 세제곱근만큼 어긋난다.

## 교환자 공식

국소성에서 Borcherds 항등식과 약한 결합성이 따라 나온다. Borcherds 항등식의 한 특수한 경우가 다음 교환자 공식이다.

$$
\big\lbrack a_{(m)},b_{(n)}\big\rbrack=\sum\binom{m}{k}{\big(a_{(k)}b\big)}_{(m+n-k)}
$$

합은 $k\ge0$ 에 걸치고, 절단 조건 때문에 유한합이다. $m=0$ 이면 우변이 $k=0$ 항 하나로 줄어 $a_{(0)}$ 이 도함수처럼 작용한다. 아래에서 무게 1 성분의 [Lie 대수](lie-algebras.md) 괄호가 여기서 나온다.

## 무게 1 성분의 Lie 대수

임의의 VOA 에서 $V_1$ 은 괄호 $\lbrack a,b\rbrack=a_{(0)}b$ 로 Lie 대수가 된다. 격자 VOA 에서 그 차원은 다음 값이다.

$$
\dim{(V_L)}_1=n+\char35{}\lbrace\alpha\in L:\langle\alpha,\alpha\rangle=2\rbrace
$$

$\mathfrak h$ 에서 오는 $n$ 차원 [Cartan 부분대수](cartan-subalgebras.md)와 최소벡터에서 오는 근벡터들이다. $L=E_8$ 이면 $8+240=248$ 로 $E_8$ Lie 대수가 재현된다. [Leech 격자](leech-lattice.md)는 $\langle\alpha,\alpha\rangle=2$ 인 벡터가 없으므로 $V_\Lambda$ 의 무게 1 성분은 24 차원이고 근이 없는 가환 Lie 대수만 남는다.

## Zhu 의 모듈러 불변성

두 유한성 조건을 건다.

- 유리성. 모든 가군이 기약가군의 직합으로 완전분해된다.
- $C_2$ 여유한. $a_{(-2)}b$ 꼴 원소들이 펼치는 공간 $C_2(V)$ 에 대해 $\dim V/C_2(V)\lt\infty$ 다.

Zhu 가 1996 년에 증명한 정리에 따르면, 이런 $V$ 의 기약가군 $M_1,\dots,M_r$ 의 지표들이 펼치는 공간은 $\mathrm{SL}(2,\mathbb Z)$ 의 작용에 닫혀 있다. 행렬 $\gamma$ 마다 다음 등식이 성립한다.

$$
\mathrm{ch}M_i(\gamma\tau)=\sum{\rho(\gamma)}_{ij}\mathrm{ch}M_j(\tau)
$$

합은 $j$ 에 걸치고, $\gamma\tau$ 는 $\gamma$ 가 $\tau$ 에 주는 1 차 분수 변환이다. 홀로모픽이면 $r=1$ 이므로 지표가 $\mathrm{SL}(2,\mathbb Z)$ 의 1 차원 표현을 따라 변하고, 스칼라배를 제외하면 모듈러 함수다. $c=24$ 이고 홀로모픽이며 $\dim V_1=0$ 인 VOA 의 지표는 무게 0 의 모듈러 함수라 $j$ 의 다항식이다. 극이 1 위수이며 상수항이 $\dim V_1=0$ 이므로 그 지표는 $j-744$ 다.

## 중심전하 24 의 홀로모픽 VOA

Schellekens 는 1993 년에 $c=24$ 인 홀로모픽 VOA 의 무게 1 Lie 대수가 71 가지 형태 중 하나임을 계산했다. 2010 년대 후반부터 여러 연구자가 $V_1$ 이 0 이 아닌 70 가지 경우마다 그런 VOA 가 하나씩 존재하고 유일함을 증명해 갔다. $\dim V_1=0$ 인 것이 $V^\natural$ 이다. $V^\natural$ 이 그런 유일한 VOA 라는 명제는 **Frenkel–Lepowsky–Meurman 추측**으로 남아 있다.

# 활용

- 괴물 달빛. [괴물 달빛 추측](monstrous-moonshine.md)의 $V^\natural$ 은 Leech 격자 VOA 의 $\mathbb Z/2$ 궤도체이고 $\mathrm{Aut}(V^\natural)=\mathbb M$ 이다. 지표가 $j-744$ 이므로 $\mathbb M$ 의 등급 표현이 된다. Borcherds 의 증명은 $V^\natural$ 에 쌍곡격자 VOA 를 텐서해 무한차원 Lie 대수를 만드는 데서 출발한다.
- 등각장론과 위상적 장론. VOA 는 2 차원 등각장론의 손지기(chiral) 부분을 정의한다. 유리 VOA 의 가군 [범주](category.md)는 [모듈러 텐서범주](modular-tensor-categories.md)이고, 그것이 3 차원 [Chern–Simons 이론](chern-simons.md)과 [매듭 불변량](knot-invariants.md)을 준다.
- W-대수. Virasoro 대수를 고차 스핀 장으로 확장한 VOA 들이다. Drinfeld–Sokolov 축소로 affine VOA 에서 만들어지고 기하학적 Langlands 의 국소 이론에 쓰인다.
- 손지기 대수와 인수분해 대수. Beilinson–Drinfeld 가 VOA 를 대수곡선 위의 층으로 재정식화했다. 좌표에 의존하지 않는 정의라 기하학적 Langlands 로 이어진다.
- 4 차원 판본. 4 차원 $\mathcal N=2$ 초등각 이론에 VOA 를 대응시키는 구성이 2013 년 이후 연구되고 있다.

# 연관 문서

## 선수지식

- [Lie 대수](lie-algebras.md)
- [모듈러 형식](modular-forms.md)
- [Virasoro 대수](virasoro-algebra.md)

## 더 알아보기

- [괴물 달빛 추측](monstrous-moonshine.md)
- [Zhu 대수](zhu-algebra.md)

#algebra #complex_analysis #construction
