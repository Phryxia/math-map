# 범주 O

# 개요

**범주 $\mathcal O$(category $\mathcal O$)** 는 반단순 [Lie 대수](lie-algebras.md)의 무한차원 [가군](modules.md) 가운데 유한차원 표현처럼 무게로 분해되고 최고무게를 갖는 것들을 모은 범주다. $\mathfrak{sl}(2)$ 에서 무게 $0,-2,-4,\dots$ 를 하나씩 갖는 Verma 가군은 무게 $-2,-4,\dots$ 로 된 부분가군을 포함하고, 그것으로 나눈 몫이 $1$ 차원 자명표현이다. 무한차원 가군이 몇 개의 단순 조각으로 이루어지는지, 어느 조각이 몇 번 들어가는지가 문제다. 범주 $\mathcal O$ 는 조각의 수가 유한하도록 가군에 조건을 걸고, 그 중복도를 [Kazhdan–Lusztig 다항식](kazhdan-lusztig.md)으로 계산한다.

# 직관

최고무게 $\lambda$ 를 가진 가군 중 가장 큰 것을 Borel $\mathfrak b$ 의 1 차원 표현 $\mathbb C_\lambda$ 에서 다음 식으로 유도한다.

$$
M(\lambda)=U(\mathfrak g)\otimes_{U(\mathfrak b)}\mathbb C_\lambda
$$

Poincaré–Birkhoff–Witt 정리로 $M(\lambda)$ 는 음근 벡터들의 단항식을 기저로 갖는 자유 가군이고 무게 중복도는 Kostant 분할함수가 준다.

최고무게 $\lambda$ 의 가군은 모두 $M(\lambda)$ 의 몫이므로 $M(\lambda)$ 는 유일한 극대 부분가군을 갖고 그 몫이 단순가군 $L(\lambda)$ 다. $\mathrm{ch}\thinspace M(\lambda)$ 는 Weyl 분모로 나눈 지수 하나로 닫힌 꼴이므로, $\mathrm{ch}\thinspace L(\lambda)$ 를 Verma 지표의 정수결합으로 쓰면 단순가군의 지표를 안 것이 되고 중복도 $\lbrack M(\mu):L(\lambda)\rbrack$ 가 그 결합계수다.

# 정의

## 범주 O

$\mathfrak g$ 를 복소 반단순 Lie 대수, $\mathfrak h\subset\mathfrak b\subset\mathfrak g$ 를 Cartan 과 Borel 이라 하자. **범주 O(category O)** $\mathcal O$ 의 대상은 아래 세 조건을 만족하는 $U(\mathfrak g)$ 가군 $M$ 이다[^2].

1. $M$ 은 유한생성이다.
2. $M$ 은 $\mathfrak h$ 무게공간 $M_\mu$ 들의 직합으로 분해되고, 각 $M_\mu$ 는 유한차원이다.
3. 모든 $v\in M$ 에 대해 $U(\mathfrak n^+)v$ 가 유한차원이다.

유한차원 가군은 세 조건을 모두 만족한다. $\mathfrak g=\mathfrak{sl}(2)$ 이고 $\mathfrak n^+=\mathbb Ce$ 일 때, 기저 $v,fv,f^2v,\dots$ 의 무게가 $\lambda,\lambda-2,\lambda-4,\dots$ 이고 $e f^kv=k(\lambda-k+1)f^{k-1}v$ 인 가군은 조건 2 와 3 을 만족한다. 이 가군이 아래의 $M(\lambda)$ 다.

## Verma 와 단순가군

$M(\lambda)$ 와 $L(\lambda)$ 를 다음 두 식으로 둔다.

$$
\begin{gathered}
M(\lambda)=U(\mathfrak g)\otimes_{U(\mathfrak b)}\mathbb C_\lambda\cr
L(\lambda)=M(\lambda)/\mathrm{rad}\thinspace M(\lambda)
\end{gathered}
$$

$M(\lambda)$ 를 **Verma 가군(Verma module)** 이라 하고, $\mathrm{rad}\thinspace M(\lambda)$ 는 $M(\lambda)$ 의 유일한 극대 부분가군이다. 그 몫 $L(\lambda)$ 가 최고무게 $\lambda$ 의 **단순가군(simple module)** 이다.

$\mathfrak{sl}(2)$ 에서 $\lambda=0$ 이면 $e\cdot fv=hv+fev=0$ 이므로 $fv$ 가 최고무게 $-2$ 의 부분가군을 생성하고, 이것이 $M(-2)$ 와 동형인 극대 부분가군이다. $L(0)$ 은 $v$ 하나로 펼쳐지는 $1$ 차원 자명표현이다.

## 블록

[Weyl 군](weyl-groups.md)의 **점작용(dot action)** 은 $w\cdot\lambda=w(\lambda+\rho)-\rho$ 이다. $U(\mathfrak g)$ 의 중심 $Z(\mathfrak g)$ 는 $M(\lambda)$ 위에 스칼라로 작용하고, 그 스칼라를 주는 준동형 $\chi_\lambda:Z(\mathfrak g)\to\mathbb C$ 를 **중심지표(central character)** 라 한다. $Z(\mathfrak g)$ 가 일반화 [고윳값](eigenvalues.md) $\chi$ 로 작용하는 대상들의 부분범주를 $\mathcal O_\chi$ 로 적는다.

$\mathfrak{sl}(2)$ 에서 $\rho=1$ 이고 $s\cdot\lambda=-\lambda-2$ 이므로 $s\cdot 0=-2$ 다. Casimir 원소 $h^2+2h+4fe$ 는 $M(0)$ 의 최고무게 벡터에 $0$, $M(-2)$ 의 최고무게 벡터에 $(-2)^2+2(-2)=0$ 으로 작용하므로 $\chi_0=\chi_{-2}$ 다.

# 성질

## 유한 길이와 단순 대상

$\mathcal O$ 는 [아벨 범주](abelian-categories.md)이고 부분가군과 몫가군과 유한 직합에 닫혀 있으며 모든 대상이 유한 길이다. 그래서 Jordan–Hölder 중복도 $\lbrack M:L(\lambda)\rbrack$ 를 말할 수 있다.

$\lambda\in\mathfrak h^\ast$ 에 대한 $L(\lambda)$ 들이 $\mathcal O$ 의 단순 대상 전부이고 서로 동형이 아니다. $L(\lambda)$ 가 유한차원일 필요충분조건은 $\lambda$ 가 지배적 정수무게라는 것이다.

## 블록 분해

[Harish-Chandra 동형](harish-chandra-isomorphism.md) $Z(\mathfrak g)\cong S(\mathfrak h)^{W\cdot}$ 로 중심지표 $\chi_\lambda$ 가 정해지고, $\chi_\lambda=\chi_\mu$ 일 필요충분조건은 $\mu\in W\cdot\lambda$ 라는 것이다. 따라서 범주는 다음 직합으로 쪼개진다.

$$
\mathcal O=\bigoplus\mathcal O_\chi
$$

직합은 중심지표 $\chi$ 에 걸친다. 정수 정칙 $\lambda$ 의 블록 $\mathcal O_\lambda$ 는 $|W|$ 개의 단순 대상을 갖는다.

## 사영 대상과 BGG 상반성

$\mathcal O$ 는 사영 대상을 충분히 갖는다. $L(\lambda)$ 의 사영 덮개를 $P(\lambda)$ 라 쓴다.

Bernstein, Gelfand, Gelfand 는 1976 년에 모든 $P(\lambda)$ 가 Verma 가군에 의한 여과를 갖고, 그 중복도가 여과의 선택에 의존하지 않으며 다음 등식을 만족함을 보였다[^1]. 이것이 BGG(Bernstein–Gelfand–Gelfand) 상반성이다.

$$
\bigl(P(\lambda):M(\mu)\bigr)=\bigl\lbrack M(\mu):L(\lambda)\bigr\rbrack
$$

여과의 맨 위 몫은 $M(\lambda)$ 이고 중복도는 $1$ 이다.

결정 행렬 $D_{\mu\lambda}=\lbrack M(\mu):L(\lambda)\rbrack$ 와 Verma 여과 행렬 $V_{\lambda\mu}=(P(\lambda):M(\mu))$ 에 대해 $V=D^{\mathsf T}$ 이다. 그래서 Cartan [행렬](matrices.md)은 다음 꼴이라 대칭이다.

$$
C_{\lambda\nu}=\bigl\lbrack P(\lambda):L(\nu)\bigr\rbrack={\bigl(D^{\mathsf T}D\bigr)}_{\lambda\nu}
$$

유한차원 대수에서 이런 성질을 갖는 것을 준유전 대수 또는 최고무게 범주라 하고 범주 $\mathcal O$ 의 블록이 그 원형이다.

## KL 추측

정수 정칙 블록에서 $\lambda$ 를 반지배적으로 잡고 $w_0$ 를 최장원이라 하자. KL(Kazhdan–Lusztig) 추측은 다음 두 등식이다.

$$
\begin{gathered}
\bigl\lbrack M(y\cdot\lambda):L(w\cdot\lambda)\bigr\rbrack=P_{w_0y,\thinspace w_0w}(1)\cr
\mathrm{ch}\thinspace L(w\cdot\lambda)=\sum(-1)^{\ell(w)-\ell(y)}P_{y,w}(1)\thinspace\mathrm{ch}\thinspace M(y\cdot\lambda)
\end{gathered}
$$

둘째 식의 합은 $y\le w$ 에 걸친다. Beilinson–Bernstein 과 Brylinski–Kashiwara 가 [깃발다양체](flag-varieties.md) 위의 $D$ 가군으로 증명했다[^3]. 중복도가 교차 코호몰로지 [층](sheaves.md)의 줄기 차원으로 계산되므로 양수성이 따라온다.

## sl₂ 의 블록

$\lambda=0$ 의 블록에는 무게가 둘 있다. $e\cdot0=0$ 과 $s\cdot0=-2$ 다.

- $M(0)$ 은 길이 $2$ 이고 $L(0)$ 과 $L(-2)$ 를 조성인자로 갖는다.
- $M(-2)$ 는 이미 단순해 $M(-2)=L(-2)$ 다.
- $P(0)=M(0)$ 이고 Verma 여과 길이는 $1$ 이다.
- $P(-2)$ 는 길이 $2$ 의 Verma 여과를 갖는다. $M(-2)$ 와 $M(0)$ 이 한 번씩 들어가고 조성인자로 $L(-2)$ 가 두 번, $L(0)$ 이 한 번 나온다.

$\bigl(P(-2):M(0)\bigr)=1$ 이고 $\bigl\lbrack M(0):L(-2)\bigr\rbrack=1$ 로 상반성이 성립한다. $\mathrm{ch}\thinspace L(0)=\mathrm{ch}\thinspace M(0)-\mathrm{ch}\thinspace M(-2)$ 도 여기서 읽힌다. 유한차원 가군의 지표를 Verma 지표의 교대합으로 쓰는 이 식이 일반 $\mathfrak g$ 에서 [Weyl 지표 공식](weyl-character-formula.md)이고, 일반 $\lambda$ 에서 교대합의 계수를 KL 다항식이 준다.

## 작은 랭크의 경우

$A_1$ 과 $A_2$ 에서는 모든 KL 다항식이 $1$ 이라 중복도가 Bruhat 순서의 지시함수가 된다. 반지배적 $\lambda$ 에 대해 $\lbrack M(y\cdot\lambda):L(w\cdot\lambda)\rbrack$ 는 $y\ge w$ 이면 $1$, 아니면 $0$ 이다.

$A_3$ 부터 $1$ 이 아닌 KL 다항식이 나타나고 중복도가 $2$ 이상인 경우가 생긴다. 상반성과 Cartan 대칭성은 KL 다항식의 값과 무관하게 성립한다.

## 구조 정리

- BGG 분해. 유한차원 $L(\lambda)$ 의 Verma 분해가 존재한다. Weyl 지표 공식의 가군 수준 판본이다.
- Verma 사이의 사상. $\mathrm{Hom}(M(\mu),M(\lambda))$ 는 $0$ 또는 $1$ 차원이고, $0$ 이 아닐 필요충분조건은 $\mu$ 가 $\lambda$ 에 강하게 연결된다($\mu\uparrow\lambda$)는 것이다. 사상이 있으면 항상 단사다.
- [Jantzen 여과](jantzen-filtration.md). $M(\lambda)$ 에 자연스러운 감소 여과가 있고 그 지표의 합이 닫힌 꼴이다. 단순성 판정과 중복도 계산의 도구다.
- 번역 함자. 무게를 벽 쪽으로 밀고 당기는 [함자](functors.md)들이 블록 사이의 동치와 벽 넘기 함자를 준다. 정수 정칙 블록은 모두 서로 동치다.
- Koszul 쌍대성. 정칙 블록의 대수는 Koszul 이고 그 Koszul 쌍대가 자기 자신이다. 특이 블록의 Koszul 쌍대는 포물형 범주 $\mathcal O$ 의 블록이다. KL 다항식의 계수가 등급 중복도로 해석된다.

## 국소화와 범주화

- [Beilinson–Bernstein 국소화](beilinson-bernstein.md). $\mathcal O$ 의 블록이 깃발다양체 위 $D$ 가군의 범주와 동치이며, KL 추측의 증명이 이 동치를 타고 위상수학으로 건너간다.
- 범주화. $\mathcal O$ 의 [사영가군](projective-modules.md)과 번역 함자가 [Hecke 대수](iwahori-hecke-algebras.md)의 작용을 실현하고, 이것이 Soergel 쌍가군 연구의 출발점이다.
- 아핀과 모듈러 판본. [아핀 Lie 대수](affine-lie-algebras.md)의 범주 $\mathcal O$ 는 [정점작용소대수](vertex-operator-algebras.md)와 등각장론으로 이어지고, 양의 표수에서는 Lusztig 추측과 그 반례 이후의 $p$-KL 다항식으로 이어진다.

# 활용

## Cartan 행렬의 계산

$A_1$ 과 $A_2$ 의 정수 정칙 블록에서 결정 행렬을 Bruhat 순서로 적고, BGG 상반성으로 Verma 여과 행렬을 만든 뒤 곱해 Cartan 행렬을 얻는다. 아래에서 $\lambda$ 는 반지배적이다.

$C_{w_0,w_0}=1$ 은 $P(w_0\cdot\lambda)=M(w_0\cdot\lambda)$ 이고 $L(w_0\cdot\lambda)$ 가 그 안에 한 번만 나온다는 뜻이다. $w_0\cdot\lambda$ 는 지배적이라 Verma 가 이미 사영이다.

$C_{e,e}=|W|$ 는 큰 사영가군의 크기다. $P(e\cdot\lambda)$ 는 모든 Verma 가군을 한 번씩 여과로 갖고 $L(e\cdot\lambda)$ 를 $|W|$ 번 포함한다. $\mathfrak{sl}(2)$ 에서 $P(-2)$ 가 $L(-2)$ 를 두 번 갖던 것의 일반형이며, 이 대상은 사영이면서 단사다. 반대로 $M(e\cdot\lambda)=L(e\cdot\lambda)$ 는 이미 단순하다.

$A_1$ 과 $A_2$ 에서 $M(w_0\cdot\lambda)$ 는 블록의 모든 단순가군을 한 번씩 조성인자로 갖는다.

$A_3$ 부터는 이 표를 Bruhat 순서만으로 채울 수 없다. 어떤 성분에서 KL 다항식 $P_{x,y}(q)$ 가 $1+q$ 가 되고 중복도가 $2$ 로 뛴다.

## 지표 계산과 범주화

- 지표 계산. 무한차원 최고무게 가군의 지표를 Verma 지표의 정수결합으로 얻는 표준 절차이며, Weyl 지표 공식이 특수한 경우다.
- Hecke 대수의 범주화. 번역 함자와 사영가군이 Hecke 대수를 실현하므로 조합적 항등식이 함자 사이의 동형으로 올라간다.
- 기하적 표현론의 시험장. 국소화 정리, 교차 코호몰로지, Koszul 쌍대성이 이 범주에서 먼저 확인되고 다른 곳으로 옮겨진다.
- 다른 범주의 본보기. 최고무게 범주라는 개념이 $\mathcal O$ 를 추상화한 것이고, [대수군](algebraic-groups.md)의 유리 표현이나 [양자군](quantum-groups.md)의 표현이 같은 틀로 다루어진다.

[^1]: I. N. Bernstein, I. M. Gelfand, S. I. Gelfand, *A certain category of g-modules*, Funkcional. Anal. i Priložen. **10** (1976), 1–8. 범주의 정의, 사영 대상의 존재, 상반성.

[^2]: J. E. Humphreys, *Representations of Semisimple Lie Algebras in the BGG Category O*, GSM 94, AMS (2008). 정의와 정리 진술은 이 책의 1–8 장을 따른다.

[^3]: A. Beilinson, J. Bernstein, *Localisation de g-modules*, C. R. Acad. Sci. Paris **292** (1981), 15–18; J.-L. Brylinski, M. Kashiwara, *Kazhdan–Lusztig conjecture and holonomic systems*, Invent. Math. **64** (1981), 387–410. KL 추측의 증명.

# 연관 문서

## 선수지식

- [최고무게 가군](highest-weight-modules.md)
- [Harish-Chandra 동형](harish-chandra-isomorphism.md)
- [Kazhdan–Lusztig 다항식](kazhdan-lusztig.md)

## 더 알아보기

- [Beilinson–Bernstein 국소화](beilinson-bernstein.md)
- [Jantzen 여과](jantzen-filtration.md)

#algebra #group_theory #category_theory #combinatorics
