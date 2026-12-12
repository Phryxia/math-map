# D 가군

# 개요

**D 가군(D-module)** 은 미분작용소의 환 위의 가군으로, 선형 편미분방정식계를 좌표와 무관한 대수적 대상으로 다루는 틀이다. 복소평면 위의 방정식 $xy'=\tfrac12 y$ 는 해가 $\sqrt x$ 라서 원점을 한 바퀴 돌면 부호가 바뀌고, 방정식 $xu=0$ 은 보통 함수 해가 $0$ 뿐이지만 Dirac 델타가 해다. 두 방정식을 미분작용소의 환을 그 작용소로 나눈 가군으로 바꾸면, 해의 다가성과 원점에 몰린 해를 가군의 성질로 계산한다.

# 직관

다항식 계수 미분작용소는 $x$ 를 곱하는 작용소와 미분 $\partial=d/dx$ 로 만든 식이다. 함수 $f$ 에 $\partial x$ 를 쓰면 $(xf)'=f+xf'$ 이므로 두 작용소의 곱은 $\partial x=x\partial+1$ 을 만족한다. 이 관계로 만든 비가환환을 $D$ 라 한다.

방정식 $(x\partial-\tfrac12)y=0$ 의 해 $y$ 하나는 $D$ 에서 함수로 가는 사상 $Q\mapsto Qy$ 를 준다. 이 사상은 $D(x\partial-\tfrac12)$ 를 $0$ 으로 보내므로 $M=D/D(x\partial-\tfrac12)$ 에서 함수로 가는 $D$ 가군 준동형이다. 거꾸로 그런 준동형은 $1$ 의 상이 해이므로, 해 전체는 $M$ 에서 함수 공간으로 가는 준동형 전체다.

원점이 아닌 점 근처에서 해는 $\sqrt x$ 의 상수배로 $1$ 차원이다. 원점 근처에서는 한 값으로 정해진 정칙 해가 $0$ 뿐이다. 방정식의 최고차 계수 $x$ 가 원점에서 $0$ 이 되어 해의 꼴이 바뀌는 것이다.

$M\_\delta=D/Dx$ 에서 분포로 가는 준동형은 $x u=0$ 인 분포 $u$ 와 같고, 그런 $u$ 는 델타의 상수배다. $M\_\delta$ 는 원점에 받침이 있는 가군이고, $\partial^k$ 의 상이 델타의 $k$ 계 도함수에 대응한다.

# 정의

## 미분작용소의 층

$X$ 는 매끄러운 복소 대수다양체이고 $\mathcal O\_X$ 는 정칙 함수의 층이다. $\mathcal O\_X$ 의 원소를 곱하는 작용소와 벡터장이 생성하는 $\mathrm{End}\_{\mathbb C}(\mathcal O\_X)$ 의 부분환의 층을 $\mathcal D\_X$ 라 한다. 국소 좌표 $x\_1,\dots,x\_n$ 에서 $\mathcal D\_X$ 의 원소는 $\sum\_\alpha a\_\alpha(x)\partial^\alpha$ 꼴이고, $\partial\_ix\_j-x\_j\partial\_i=\delta\_{ij}$ 를 만족한다. $X=\mathbb C$ 이면 전역 단면이 직관 절의 $D$ 다.

## D 가군

$\mathcal D\_X$ 의 작용을 가진 준연접 $\mathcal O\_X$ [가군](modules.md)을 왼쪽 **D 가군** 이라 한다. $\mathcal O\_X$ 자신은 미분으로 D 가군이고, $\mathcal O\_X$ 위에서 유한 생성인 D 가군은 평탄 [접속](connection.md)을 가진 벡터다발과 같다. 직관 절의 $M$ 은 원점 밖에서 접속 $\nabla=d-\tfrac12\thinspace dx/x$ 를 가진 직선다발이다.

## 특성 다양체

$\mathcal D\_X$ 를 작용소의 차수로 거른 등급환은 여접다발 $T^\ast X$ 위 함수의 층이다. 국소 좌표에서 $\partial\_i$ 는 여접 좌표 $\xi\_i$ 로 간다. 유한 생성 D 가군 $M$ 에 좋은 거르기를 주고 그 등급 가군의 받침을 잡은 것을 **특성 다양체(characteristic variety)** $\mathrm{Ch}(M)\subset T^\ast X$ 라 한다. 이것은 거르기의 선택과 무관하다.

$M=\mathcal D\_X/\mathcal D\_XP$ 이면 $\mathrm{Ch}(M)$ 은 $P$ 의 최고차 기호가 $0$ 인 점 전체다. 직관 절의 $M$ 은 기호 $x\xi$ 의 영점 $\lbrace\xi=0\rbrace\cup\lbrace x=0\rbrace$ 이고, $M\_\delta$ 는 $\lbrace x=0\rbrace$ 다.

## 홀로노믹 가군

0 이 아닌 유한 생성 D 가군 $M$ 이 $\dim\mathrm{Ch}(M)=\dim X$ 를 만족하면 **홀로노믹(holonomic)** 이라 한다. 직관 절의 두 가군은 특성 다양체가 $T^\ast\mathbb C$ 안의 직선들이라 홀로노믹이다. 홀로노믹 가군이 모든 곡선으로 제한했을 때 Fuchs 형의 정칙 특이점만 가지면 **정칙 홀로노믹(regular holonomic)** 이라 한다.

# 성질

## Bernstein 부등식

$M\ne 0$ 이 유한 생성이면 $\dim\mathrm{Ch}(M)\ge\dim X$ 다.[^2] 특성 다양체는 $T^\ast X$ 의 사교 형식에 대한 공등방 부분다양체이고, 공등방 부분다양체의 차원은 $\dim X$ 이상이다. 그래서 홀로노믹 가군은 특성 다양체가 가장 작은 가군이다.

## 유한 길이와 함자

홀로노믹 가군은 유한 길이를 갖고, 홀로노믹 가군의 범주는 쌍대, 사상을 따른 당김과 밂에 대해 닫혀 있다.[^2] Kashiwara 의 동치에 따르면 매끄러운 닫힌 부분다양체 $Z$ 에 받침이 있는 $X$ 위의 D 가군은 $Z$ 위의 D 가군과 같다. 직관 절의 $M\_\delta$ 는 원점 위의 $1$ 차원 벡터공간에 대응한다.

## de Rham 함자와 Riemann–Hilbert 대응

$n=\dim X$ 라 할 때 de Rham 함자를 다음으로 둔다.

$$
\mathrm{DR}(M)=\Omega_X^\bullet\otimes_{\mathcal O_X}M\lbrack n\rbrack
$$

$\Omega\_X^\bullet$ 는 미분형식의 복합체이고 미분은 $M$ 의 접속으로 정한다. $M$ 이 홀로노믹이면 $\mathrm{DR}(M)$ 은 [편향층](perverse-sheaves.md)이고, Kashiwara 와 Mebkhout 은 $\mathrm{DR}$ 이 정칙 홀로노믹 가군의 아벨 범주와 편향층의 범주의 동치라는 것을 증명했다.[^3][^4] 차원 $1$ 의 경우가 정칙 특이점 방정식에 대한 [Riemann–Hilbert 대응](riemann-hilbert-correspondence.md)이다. 직관 절의 $M$ 은 원점 밖에서 모노드로미 $-1$ 의 국소계로 가고, $M\_\delta$ 는 원점의 점 층으로 간다.

## Bernstein–Sato 다항식

다항식 $f$ 에 대해 $D\lbrack s\rbrack$ 의 원소 $P$ 와 다항식 $b(s)$ 가 있어 $P\thinspace f^{s+1}=b(s)f^s$ 를 만족한다.[^1] 이런 $b$ 가운데 최고차 계수가 $1$ 이고 차수가 가장 작은 것을 **Bernstein–Sato 다항식(Bernstein–Sato polynomial)** 이라 한다. $f=x$ 이면 $\partial x^{s+1}=(s+1)x^s$ 이므로 $b(s)=s+1$ 이다. $f=x^2$ 이면 다음에서 $b(s)=(s+1)(s+\tfrac12)$ 이다.

$$
\tfrac14\partial^2x^{2s+2}=(s+1)(s+\tfrac12)\thinspace x^{2s}
$$

존재의 증명은 $f^s$ 가 생성하는 $D\lbrack s\rbrack$ 가군의 홀로노믹성에서 나온다.

# 활용

- 분포 $f\_+^s$ 의 해석적 연속. Bernstein–Sato 다항식으로 $\int f\_+^s\varphi\thinspace dx$ 를 $s$ 의 유리형 함수로 넓히고, 극점은 $b(s)$ 의 근에서 음의 정수만큼 옮긴 점들 가운데 있다.[^1]
- [Beilinson–Bernstein 국소화](beilinson-bernstein.md). [Lie 대수](lie-algebras.md)의 표현을 [깃발다양체](flag-varieties.md) 위의 D 가군으로 옮기고, 위의 Riemann–Hilbert 대응으로 편향층으로 옮겨 [Kazhdan–Lusztig 다항식](kazhdan-lusztig.md)의 중복도 공식을 얻는다.
- 홀로노믹 함수와 항등식의 증명. 홀로노믹 가군이 만족하는 연립 방정식으로 특수함수의 적분과 합을 다루고, Zeilberger 의 창조적 망원(creative telescoping)이 이 유한성으로 합의 점화식을 찾는다.[^5]

[^1]: I. N. Bernstein, "The analytic continuation of generalized functions with respect to a parameter", *Functional Analysis and Its Applications* 6 (1972), 273–285.
[^2]: J.-E. Björk, *Rings of Differential Operators*, North-Holland, 1979.
[^3]: M. Kashiwara, "The Riemann–Hilbert problem for holonomic systems", *Publications of the Research Institute for Mathematical Sciences* 20 (1984), 319–365.
[^4]: Z. Mebkhout, "Une autre équivalence de catégories", *Compositio Mathematica* 51 (1984), 63–88.
[^5]: D. Zeilberger, "A holonomic systems approach to special functions identities", *Journal of Computational and Applied Mathematics* 32 (1990), 321–368.

# 연관 문서

## 선수지식

- [Riemann–Hilbert 대응](riemann-hilbert-correspondence.md)
- [편향층](perverse-sheaves.md)

## 더 알아보기

아직 연결한 문서가 없다.

#algebra #algebraic_topology #complex_analysis
