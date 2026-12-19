# Bruhat–Tits 건물

# 개요

**Bruhat–Tits 건물(Bruhat–Tits building)** 은 $p$ 진수체 같은 국소체 위의 행렬군이 작용하는 아핀 건물이다. $\mathrm{SL}(2,\mathbb Q_p)$ 에서 성분이 모두 $p$ 진 정수인 행렬의 군 $\mathrm{SL}(2,\mathbb Z_p)$ 는 콤팩트 부분군이다. 이것보다 큰 콤팩트 부분군이 있는지, 이것과 켤레가 아닌 극대 콤팩트 부분군이 있는지는 행렬 계산만으로는 보기 어렵다. Bruhat–Tits 건물은 이 군을 나무 같은 도형의 대칭으로 보고, 콤팩트 부분군을 그 도형에서 움직이지 않는 점의 안정자로 바꿔 분류한다.

# 직관

$\mathbb Q_p^2$ 안에서 $\mathbb Z_p e_1+\mathbb Z_p e_2$ 꼴로 적히는 부분집합을 격자라 하고, $L$ 과 $p^kL$ 을 같은 것으로 본다. $L_0=\mathbb Z_p^2$ 에서 시작해, $L_0\supsetneq L\supsetneq pL_0$ 인 격자 $L$ 을 $L_0$ 의 이웃이라 한다. $L/pL_0$ 은 $L_0/pL_0=\mathbb F_p^2$ 의 $1$ 차원 부분공간이므로 이웃은 $p+1$ 개다.

모든 격자의 류를 꼭짓점으로, 이웃 관계를 간선으로 두면 꼭짓점마다 차수가 $p+1$ 인 나무가 나온다. 아래 그림은 $p=2$ 일 때 $L_0$ 에서 세 걸음까지다.

![가운데 L₀ 에서 세 갈래로 뻗고 이후 꼭짓점마다 두 갈래로 갈라지는 나무. 가운데를 지나는 경로 하나가 굵게 칠해져 있다](figures/bruhat-tits-buildings-tree.svg)

$\mathrm{SL}(2,\mathbb Q_p)$ 의 원소는 격자를 격자로 보내고 이웃을 이웃으로 보내므로 이 나무에 작용한다. $\mathrm{SL}(2,\mathbb Z_p)$ 는 $L_0$ 을 고정한다. 콤팩트 부분군이 고정하는 꼭짓점을 찾으면, 그 부분군은 그 꼭짓점의 안정자에 들어간다.

# 정의

## 격자와 꼭짓점

$F$ 를 국소체, $\mathcal O$ 를 그 정수환, $\varpi$ 를 균일화 원소(uniformizer), $q$ 를 잉여체 $\mathcal O/\varpi\mathcal O$ 의 원소 수라 한다. $\mathbb Q_p$ 이면 $\mathcal O=\mathbb Z_p$, $\varpi=p$, $q=p$ 다. $F^n$ 의 기저 $e_1,\dots,e_n$ 으로 $\mathcal O e_1+\cdots+\mathcal O e_n$ 이라 적히는 부분집합을 **격자(lattice)** 라 한다.

$\mathrm{SL}(n,F)$ 의 **Bruhat–Tits 건물** $\mathcal B_n$ 은 격자의 류 $\lbrack L\rbrack=\lbrace\varpi^kL:k\in\mathbb Z\rbrace$ 를 꼭짓점으로 두는 단체 복합체다[^1]. 꼭짓점 $\lbrack L_0\rbrack,\dots,\lbrack L_m\rbrack$ 은 대표가 다음 사슬을 이루도록 고를 수 있을 때 단체를 이룬다.

$$
L_0\supsetneq L_1\supsetneq\cdots\supsetneq L_m\supsetneq\varpi L_0
$$

$L_i/\varpi L_0$ 은 $\mathbb F_q^n$ 의 부분공간의 사슬이므로 단체의 차원은 $n-1$ 이하다. $n-1$ 차원 단체를 방(chamber)이라 한다. $n=2$ 이면 방은 간선이고 $\mathcal B_2$ 는 직관 절의 나무다.

## 아파트

기저 $e_1,\dots,e_n$ 하나를 고정하고, $(a_1,\dots,a_n)\in\mathbb Z^n$ 에 대한 다음 꼴의 격자의 류만 모은 부분복합체를 **아파트(apartment)** 라 한다.

$$
\varpi^{a_1}\mathcal O e_1+\cdots+\varpi^{a_n}\mathcal O e_n
$$

$(a_1,\dots,a_n)$ 과 $(a_1+k,\dots,a_n+k)$ 는 같은 꼭짓점이므로 꼭짓점은 $\mathbb Z^n/\mathbb Z(1,\dots,1)$ 의 점이다. $n=2$ 이면 꼭짓점이 $a_1-a_2\in\mathbb Z$ 로 정해지고, 아파트는 양쪽으로 끝없는 경로다. 그림의 굵은 경로가 그 일부다. $n=3$ 이면 아파트는 평면을 정삼각형으로 덮은 것이다.

$\mathcal B_n$ 은 이 아파트들로 [Tits 건물](tits-buildings.md)의 두 조건을 만족하고, 아파트는 아핀 [Weyl 군](weyl-groups.md) $\tilde A_{n-1}$ 의 Coxeter 복합체다.

## Iwahori 부분군

$\mathrm{SL}(n,\mathcal O)$ 의 원소 가운데 $\varpi$ 로 나눈 나머지가 상삼각행렬인 것의 군을 **Iwahori 부분군(Iwahori subgroup)** $I$ 라 한다. $I$ 는 표준 기저에서 다음 사슬이 이루는 방을 점마다 고정하는 원소 전체다.

$$
\mathcal O^n\supsetneq\mathcal O e_1+\cdots+\mathcal O e_{n-1}+\varpi\mathcal O e_n\supsetneq\cdots\supsetneq\mathcal O e_1+\varpi\mathcal O e_2+\cdots+\varpi\mathcal O e_n
$$

$n=2$ 이면 $I$ 는 왼쪽 아래 성분이 $p$ 로 나누어지는 $\mathrm{SL}(2,\mathbb Z_p)$ 의 원소이고, 그림에서 $L_0$ 과 이웃 $\mathbb Z_pe_1+p\mathbb Z_pe_2$ 를 잇는 간선의 안정자다.

# 성질

## 꼭짓점의 이웃

꼭짓점 $\lbrack L\rbrack$ 에 이웃한 단체들은 $L/\varpi L\cong\mathbb F_q^n$ 의 부분공간의 사슬과 일대일로 대응한다. 그래서 꼭짓점 하나의 이웃은 $\mathrm{GL}(n,\mathbb F_q)$ 의 구면형 Tits 건물이다. $n=2$ 이면 이웃은 사영직선의 점 $q+1$ 개이고, $n=3$ 이면 이웃은 Tits 건물 문서 직관 절의 점과 직선의 그래프다.

## 거리와 Cartan 분해

두 꼭짓점 $\lbrack L\rbrack,\lbrack L'\rbrack$ 에는 $L=\mathcal Oe_1+\cdots+\mathcal Oe_n$, $L'=\varpi^{a_1}\mathcal Oe_1+\cdots+\varpi^{a_n}\mathcal Oe_n$ 이 되는 기저가 있다. 이것은 [Smith 표준형](smith-normal-form.md)을 단항 이데알 정역 $\mathcal O$ 위에서 쓴 것이다. 그래서 어느 두 꼭짓점이든 한 아파트에 함께 들어간다. $n=2$ 이면 두 꼭짓점 사이의 나무 거리가 $\vert a_1-a_2\vert$ 다.

$G=\mathrm{GL}(n,F)$, $K=\mathrm{GL}(n,\mathcal O)$ 로 두면 이 사실은 다음 분해와 같다.

$$
G=\bigsqcup K\thinspace\mathrm{diag}(\varpi^{a_1},\dots,\varpi^{a_n})\thinspace K
$$

합집합은 $a_1\le\cdots\le a_n$ 인 정수 열 전체에 걸친다. 이것을 **Cartan 분해(Cartan decomposition)** 라 한다. $g$ 가 속하는 이중 잉여류는 $\lbrack L_0\rbrack$ 과 $g\lbrack L_0\rbrack$ 의 상대 위치다. 방의 상대 위치로 같은 일을 하면 $I$ 에 대한 이중 잉여류가 아핀 Weyl 군의 원소마다 하나씩 나오고, 이것이 [Iwahori–Hecke 대수](iwahori-hecke-algebras.md)의 기저가 된다[^2].

## 고정점 정리와 극대 콤팩트 부분군

아파트마다 Euclid 거리를 주고 그 거리들을 하나로 맞추면 $\mathcal B_n$ 은 완비 [CAT(0) 공간](cat0-spaces.md)이 된다. 완비 CAT(0) 공간에 거리를 보존하며 작용하는 군의 궤도가 유계이면, 그 궤도를 담는 가장 작은 공의 중심이 하나로 정해지므로 군이 그 점을 고정한다. 이것을 **Bruhat–Tits 고정점 정리(Bruhat–Tits fixed point theorem)** 라 한다[^1].

$\mathrm{SL}(n,F)$ 의 콤팩트 부분군은 궤도가 유계이므로 어떤 점을 고정하고, 그 점을 담는 가장 작은 단체를 고정한다. $\mathrm{SL}(n,F)$ 의 원소는 $\lbrack L\rbrack$ 의 형(type) $\log_q\lbrack\mathcal O^n:L\rbrack$ 를 $n$ 으로 나눈 나머지를 바꾸지 않으므로, 그 단체의 꼭짓점을 하나씩 고정한다. 그래서 극대 콤팩트 부분군은 꼭짓점의 안정자다.

형은 $n$ 가지이고 $\mathrm{SL}(n,F)$ 는 같은 형의 꼭짓점끼리 추이적으로 옮긴다. 따라서 $\mathrm{SL}(n,F)$ 의 극대 콤팩트 부분군은 켤레를 빼고 정확히 $n$ 개다. $n=2$ 이면 다음 두 군이다.

$$
\begin{gathered}
\mathrm{SL}(2,\mathbb Z_p)\cr
\begin{pmatrix}p&0\cr 0&1\end{pmatrix}\mathrm{SL}(2,\mathbb Z_p)\begin{pmatrix}p&0\cr 0&1\end{pmatrix}^{-1}
\end{gathered}
$$

둘째 군은 $L_0$ 의 이웃 $p\mathbb Z_pe_1+\mathbb Z_pe_2$ 의 안정자다. $\mathrm{GL}(2,\mathbb Q_p)$ 에서는 두 군이 켤레지만 $\mathrm{SL}(2,\mathbb Q_p)$ 에서는 켤레가 아니다.

## 국소체 위 환원군

Bruhat 와 Tits 는 국소체 위의 연결 환원군 $G$ 마다 $G(F)$ 가 작용하는 아핀 건물을 만들었다[^1]. 아파트는 극대 분해 토러스의 여지표 공간을 실수로 늘린 아핀 공간이다. $G$ 가 단순연결이면 방의 안정자가 Iwahori 부분군, 단체의 안정자가 포물 부분군의 국소 판본인 parahoric 부분군(parahoric subgroup)이다. 고정점 정리는 이 일반형에서도 같은 꼴로 성립해, $G(F)$ 의 극대 콤팩트 부분군을 단체의 안정자로 분류한다.

# 활용

- 융합곱 분해. 방 하나가 $\mathrm{SL}(2,\mathbb Q_p)$ 작용의 기본 영역이므로, $\mathrm{SL}(2,\mathbb Q_p)$ 는 두 극대 콤팩트 부분군을 Iwahori 부분군을 따라 합친 융합곱(amalgamated product)이다. 이것을 Ihara 정리(Ihara's theorem)라 한다[^3].
- [Ramanujan 그래프의 명시적 구성](ramanujan-graphs.md). $p+1$ 정칙 나무를 사원수 대수의 산술 부분군으로 나눈 몫이 Ramanujan 그래프다.
- [고차원 Expander](high-dimensional-expanders.md). $\mathrm{PGL}(d+1,F)$ 의 건물을 산술 부분군으로 나눈 몫에서 Ramanujan 복합체를 만든다.
- 표현론. 표현 공간에서 Iwahori 부분군이 고정하는 벡터가 있는 표현을 Iwahori–Hecke 대수의 가군으로 바꿔 분류한다.

[^1]: F. Bruhat and J. Tits, "Groupes réductifs sur un corps local. I. Données radicielles valuées", *Publications Mathématiques de l'IHÉS* 41 (1972), 5–251.

[^2]: N. Iwahori and H. Matsumoto, "On some Bruhat decomposition and the structure of the Hecke rings of p-adic Chevalley groups", *Publications Mathématiques de l'IHÉS* 25 (1965), 5–48.

[^3]: Jean-Pierre Serre, *Trees*, Springer, 1980, Chapter II, Section 1.4.

# 연관 문서

## 선수지식

- [Tits 건물](tits-buildings.md)
- [p 진수](p-adic-numbers.md)
- [CAT(0) 공간](cat0-spaces.md)

## 더 알아보기

아직 연결한 문서가 없다.

#group_theory #number_theory #combinatorics
