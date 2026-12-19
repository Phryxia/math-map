# Kazhdan–Lusztig 다항식

# 개요

**Kazhdan–Lusztig 다항식(Kazhdan–Lusztig polynomial)** 은 [Weyl 군](weyl-groups.md)의 원소 쌍마다 정해지는 정수 계수 다항식으로, 기약표현을 끝없이 이어지는 표준 표현(Verma 가군)들에 부호를 매긴 합으로 쓸 때의 계수를 준다. $\mathfrak{sl}(2)$ 에서 무게를 수직선에 찍으면, $n,n-2,n-4,\dots$ 로 이어지는 표준 표현에서 $-n-2,-n-4,\dots$ 로 이어지는 표준 표현을 빼어 $n$ 부터 $-n$ 까지의 점 $n+1$ 개, 곧 $n+1$ 차원 기약표현이 남는다. Weyl 군이 크면 이 빼기에 어느 표준 표현이 몇 번 들어가는지가 위치마다 달라 손으로 정할 수 없다. Kazhdan 과 Lusztig 은 1979 년에 Weyl 군의 Hecke 대수에서 다항식을 정의하고 그 계수가 다항식에 $q=1$ 을 넣은 값으로 나온다고 추측했다. Beilinson–Bernstein 과 Brylinski–Kashiwara 가 1981 년에 이 추측을 증명했다.

# 직관

[Borel–Weil–Bott 정리](borel-weil-bott.md)는 표수 $0$ 에서 기약표현의 지표를 결정한다. [깃발다양체](flag-varieties.md) 위 직선다발의 [코호몰로지](cohomology.md)가 한 차수에만 살고 그 차수에서 [Weyl 지표 공식](weyl-character-formula.md)이 나온다. 표수 $p$ 에서는 코호몰로지가 여러 차수에 흩어지고 기약가군의 지표가 닫힌 공식으로 주어지지 않는다.

Weyl 군 $W$ 의 [군환](group-rings.md)에서 단순반사 $s$ 는 $s^2=1$ 을 만족한다. 이 관계를 한 매개변수 풀어 다음 이차 관계로 바꾼다.

$$
(T_s-q)(T_s+1)=0
$$

곧 $T_s^2=(q-1)T_s+q$ 다. $q=1$ 을 넣으면 $T_s^2=1$ 이라 군환으로 돌아오고, $q$ 를 소수 거듭제곱으로 두면 [유한체](finite-fields.md) 위 군 $G(\mathbb F_q)$ 의 Borel 부분군에 대한 이중잉여류 대수가 된다. 변형은 정보를 잃지 않고 매개변수 $q$ 를 하나 더한다.

이 대수에는 $q\mapsto q^{-1}$ 과 $T_w\mapsto T_{w^{-1}}^{-1}$ 로 주어지는 대합이 있고 표준기저 $T_w$ 는 그 대합에 자기쌍대가 아니다. 자기쌍대이면서 Bruhat 순서에 대해 상삼각으로 전개되고 전개 계수의 차수가 제한된 기저를 찾으면, 세 조건이 자유도를 모두 없애 그런 기저가 유일하게 하나 있다. Kazhdan–Lusztig 다항식이 그 전개 계수이고, 같은 종류의 기저가 [양자군](quantum-groups.md)의 정준기저와 결정기저로 이어진다.

# 정의

## Iwahori–Hecke 대수

$(W,S)$ 를 [Coxeter 군](coxeter-groups.md)의 Coxeter 계, $\ell$ 을 길이 함수라 하자. [Iwahori–Hecke 대수](iwahori-hecke-algebras.md) $\mathcal H$ 는 $\mathbb Z\lbrack q^{1/2},q^{-1/2}\rbrack$ 위 자유가군으로 $w\in W$ 마다 기저 원소 $T_w$ 를 갖는다. 곱셈은 $\ell(sw)\gt\ell(w)$ 이면 $T_sT_w=T_{sw}$, $\ell(sw)\lt\ell(w)$ 이면 $T_sT_w=qT_{sw}+(q-1)T_w$ 로 정해진다.

$W=S_2=\lbrace e,s\rbrace$ 이면 기저가 $T_e=1$ 과 $T_s$ 이고, $\ell(ss)=0\lt\ell(s)$ 이므로 $T_sT_s=qT_e+(q-1)T_s$ 다. 직관 절의 이차 관계가 이것이다.

## Bruhat 순서

**Bruhat 순서(Bruhat order)** $x\le w$ 는 $w$ 의 어떤 축소 표현에서 문자 몇 개를 지워 $x$ 의 축소 표현을 얻을 수 있다는 관계다.

$S_3$ 에서 $w=s_1s_2$ 의 문자를 지우면 $s_1$, $s_2$, $e$ 가 나오므로 이 셋이 $w$ 보다 작다. $s_1s_2s_1$ 은 $S_3$ 의 모든 원소보다 크거나 같다.

## KL 기저와 다항식

$\iota\colon\mathcal H\to\mathcal H$ 를 $q^{1/2}\mapsto q^{-1/2}$ 와 $T_w\mapsto T_{w^{-1}}^{-1}$ 로 정의되는 환 대합이라 하자. 각 $w\in W$ 에 대해 다음 꼴의 원소 $C_w'$ 를 생각한다.

$$
C_w'=q^{-\ell(w)/2}\sum P_{x,w}(q)T_x
$$

합은 $x\le w$ 에 걸친다. $\iota(C_w')=C_w'$ 이고, $P_{w,w}=1$ 이며, $x\lt w$ 이면 $\deg P_{x,w}\le(\ell(w)-\ell(x)-1)/2$ 인 원소 $C_w'$ 를 **KL 기저(Kazhdan–Lusztig basis)** 원소라 하고, 계수 $P_{x,w}$ 를 **Kazhdan–Lusztig 다항식** 이라 한다.

$W=S_2$ 이면 $C_s'=q^{-1/2}(T_s+T_e)$ 이다. $T_s^{-1}=q^{-1}T_s+(q^{-1}-1)$ 이므로 $\iota(C_s')=q^{1/2}(q^{-1}T_s+q^{-1})=C_s'$ 이고, $P_{e,s}=P_{s,s}=1$ 이다.

## μ 계수

$\ell(w)-\ell(x)$ 가 홀수일 때 $P_{x,w}$ 에서 허용된 최고 차수 $q^{(\ell(w)-\ell(x)-1)/2}$ 의 계수를 $\mu(x,w)$ 라 한다. 이 값이 KL 그래프의 간선 가중치가 되고, 그 그래프로 정한 원순서의 동치류가 **셀(cell)** 이다.

$W=S_2$ 에서 $\ell(s)-\ell(e)=1$ 이고 $P_{e,s}=1$ 의 $q^0$ 계수가 그 계수이므로 $\mu(e,s)=1$ 이다.

# 성질

## 존재와 유일성

각 $w\in W$ 에 대해 KL 기저 원소 $C_w'$ 가 유일하게 존재한다[^1]. 차수 상계를 하나만 느슨하게 해도 자유도가 생기므로 이 상계가 유일성을 준다. $\mathcal H$ 의 결합법칙은 Coxeter 관계에서 따라오고 $T_w$ 는 가역이다. 깃발다양체에서 Bruhat 순서는 Schubert 세포의 닫힘 관계 $X_x\subseteq X_w$ 와 같고, $S_n$ 에서는 순열의 rank [행렬](matrices.md) 비교로 판정된다.

## 재귀 계산

유일성의 증명이 알고리즘을 준다. $\ell(sw)\lt\ell(w)$ 인 단순반사 $s$ 를 잡고 $v=sw$ 라 하면 다음 등식이 성립한다.

$$
P_{x,w}=q^{1-c}P_{sx,v}+q^{c}P_{x,v}-\sum\mu(z,v)\thinspace q^{(\ell(w)-\ell(z))/2}P_{x,z}
$$

합은 $x\le z\lt v$ 이고 $sz\lt z$ 인 $z$ 에 걸친다. $c=1$ 이면 $sx\lt x$ 이고 $c=0$ 이면 $sx\gt x$ 다. 길이에 대한 귀납으로 계산되지만 항의 수가 Bruhat 구간의 크기만큼 늘어난다. 분할 실형식 $E_8$ 의 Kazhdan–Lusztig–Vogan 다항식 표를 얻은 Atlas 계산(2007)은 대규모 분산 계산이었다.

## 셀 표현

셀은 $\mathcal H$ 의 가군을 쪼갠다. Lusztig 은 Weyl 군의 양쪽 셀을 특수 유니포턴트 류와 짝지었고, 이를 유한 Chevalley 군의 표현을 분류하는 데 썼다.

## Kazhdan–Lusztig 추측

원래 추측은 [범주 O](category-o.md)의 기약 최고무게 [가군](modules.md) $L_w$ 의 지표에 관한 다음 등식이다.

$$
\mathrm{ch}\thinspace L_w=\sum(-1)^{\ell(w)-\ell(x)}P_{x,w}(1)\thinspace\mathrm{ch}\thinspace M_x
$$

합은 $x\le w$ 에 걸치고, $M_x$ 는 Verma 가군이다. Beilinson–Bernstein 과 Brylinski–Kashiwara 가 1981 년에 독립적으로 증명했고, 증명은 국소화에 기댄다. 리 대수 가군의 범주를 깃발다양체 위 $\mathcal D$ 가군의 범주와 동치로 만든 뒤 [Riemann–Hilbert 대응](riemann-hilbert-correspondence.md)으로 [편향층](perverse-sheaves.md)으로 옮기면 지표 계수가 IC(intersection cohomology) 층의 줄기 차원이 되고, 기하 쪽에서는 Deligne 의 순수성 정리가 결론을 준다.

## 교차 코호몰로지 줄기

$P_{x,w}(q)$ 는 Schubert 다양체 $X_w=\overline{BwB/B}$ 의 점 $x$ 근방에서 교차 코호몰로지 [층](sheaves.md)의 줄기를 다음 식으로 기술한다.

$$
P_{x,w}(q)=\sum\dim{\mathcal H^{2i}\bigl(\mathrm{IC}(X_w)\bigr)}_x\thickspace q^{i}
$$

합은 $i\ge0$ 에 걸친다. $X_w$ 가 $x$ 에서 매끄러우면 교차 코호몰로지가 상수층이라 $P_{x,w}=1$ 이고, 특이하면 여분의 코호몰로지가 $q$ 의 양의 차수 항으로 나타난다. 다항식의 크기가 특이점의 복잡도를 잰다.

## 패턴 회피와 매끄러움

Lakshmibai 와 Sandhya 에 따르면, $W=S_n$ 에서 $P_{e,w}=1$ 일 필요충분조건은 $w$ 가 두 패턴 $3412$ 와 $4231$ 을 피한다는 것이다. $S_3$ 까지는 모든 Schubert 다양체가 매끄러워 KL 다항식이 전부 $1$ 이고, 비자명한 예는 $S_4$ 의 두 순열에서 처음 나온다. 그 둘은 다음 값이다.

$$
\begin{gathered}
P_{e,3412}=1+q\cr
P_{e,4231}=1+q
\end{gathered}
$$

$S_5$ 에서는 $120$ 개 가운데 $32$ 개가 특이하다. 매끄러운 순열의 개수는 큰 Schröder 수 $1,2,6,22,88,366,\dots$ 로 자라지만[^4] $n!$ 보다 훨씬 느려서 $n$ 이 커지면 매끄러운 쪽이 희소해진다.

## 계수의 양수성

기하적 해석이 있는 Weyl 군에서는 계수가 차원이므로 음이 아니다. 일반 Coxeter 군에는 대응하는 다양체가 없어 오랫동안 열려 있었고, Elias 와 Williamson 이 2014 년에 Soergel 쌍가군의 범주에 강한 Lefschetz 와 Hodge–Riemann 쌍선형 관계를 직접 세워 증명했다[^2]. 대수적 대상에 Hodge 구조를 부여하는 이 방법론이 이후 여러 곳에 쓰였다.

## Lusztig 추측과 Williamson 의 반례

표수 $p$ 에서 [대수군](algebraic-groups.md) $G$ 의 기약가군 지표를 아핀 KL 다항식으로 주려는 것이 Lusztig 추측이다. $p$ 가 충분히 크면 성립하고, 처음에는 $p$ 가 Coxeter 수 $h$ 이상이기만 하면 되리라 기대했다.

Williamson 은 $\mathrm{SL}(n)$ 에서 반례의 무한족을 만들었다[^3]. 필요한 $p$ 의 하계가 $n$ 의 다항식이 아니라 지수적으로 자란다. 표수 $p$ 표현론은 KL 다항식 대신 $p$ 에 의존하는 $p$-Kazhdan–Lusztig 다항식을 요구하며, Riche 와 Williamson 이 그 틀을 정리했다.

## 계산의 어려움

$P_{x,w}$ 를 계산하는 효율적인 일반 알고리즘은 알려져 있지 않다. 재귀가 Bruhat 구간 전체를 훑고 $S_n$ 에서 구간의 크기가 초지수적으로 자란다. 실무에서는 아래 방법들로 계산을 줄인다.

- $P_{x,w}=P_{x',w'}$ 가 되는 조합적 대칭(포물형 축약, 결합 하강 집합)이 많다.
- 매끄러움 판정은 패턴 회피로 다항시간에 끝난다.
- $w$ 가 특수한 꼴이면 닫힌 공식이 알려져 있다.

# 활용

## 기약 지표의 계산

범주 $\mathcal O$ 와 유한 [Chevalley 군](chevalley-groups.md)의 [지표표](character-table.md)에서 Weyl 지표 공식이 주지 못하는 부분을 KL 다항식이 채운다. $\mathcal O$ 의 [사영가군](projective-modules.md) $P_x$ 의 Verma 여과 중복도가 $\lbrack P_x:M_w\rbrack=P_{x,w}(1)$ 이라는 BGG(Bernstein–Gelfand–Gelfand) 상반성이 있어, 다항식 표 하나가 지표, 사영분해, Ext 군을 동시에 준다.

## Schubert 다양체의 기하

$X_w$ 의 특이점 판정, 국소 교차 코호몰로지, 유리 매끄러움 여부가 $P_{x,w}$ 로 읽힌다. [Schubert 계산](schubert-calculus.md)의 구조상수는 [Schur 다항식](schur-polynomials.md) 조합론과 이어지고 특이점 정보는 KL 조합론과 이어져, 두 조합론이 같은 다양체의 다른 측면을 본다.

## 정준기저의 원형

양자군 $U_q(\mathfrak g)$ 의 정준기저(Lusztig), 결정기저(Kashiwara), KLR(Khovanov–Lauda–Rouquier) 대수의 범주화가 자기쌍대성과 삼각성으로 기저를 고정하는 KL 의 도식을 따른다. 그 기저들의 구조상수가 음이 아닌 정수라는 것도 적절한 범주에서 대상의 차원으로 실현해 증명한다. KL 다항식이 이 방법론이 처음 작동한 예다.

## Soergel 쌍가군과 범주화

Soergel 쌍가군의 범주는 $P_{x,w}$ 를 수의 열이 아니라 벡터공간의 열로 본다. 다항식의 등식이 대상의 동형으로 올라가고 계수의 양수성이 차원의 음이 아님으로 환원된다. [Khovanov 호몰로지](khovanov-homology.md)가 [Jones 다항식](jones-polynomial.md)에 대해 하는 것과 같은 상승이며, 현대 표현론의 표준 도구다.

[^1]: D. Kazhdan, G. Lusztig, *Representations of Coxeter groups and Hecke algebras*, Invent. Math. **53** (1979), 165–184. 기하적 해석은 같은 저자의 *Schubert varieties and Poincaré duality*, Proc. Sympos. Pure Math. **36** (1980).

[^2]: B. Elias, G. Williamson, *The Hodge theory of Soergel bimodules*, Ann. of Math. **180** (2014), 1089–1136.

[^3]: G. Williamson, *Schubert calculus and torsion explosion*, J. Amer. Math. Soc. **30** (2017), 1023–1046. 부록은 A. Kontorovich, P. McNamara 와 함께 썼다.

[^4]: 매끄러운 순열의 개수가 큰 Schröder 수라는 것은 Haiman 과 Bóna 의 결과다.

# 연관 문서

## 선수지식

- [Iwahori–Hecke 대수](iwahori-hecke-algebras.md)
- [Borel–Weil–Bott 정리](borel-weil-bott.md)

## 더 알아보기

- [범주 O](category-o.md)

#algebra #combinatorics #group_theory #construction
