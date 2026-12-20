# 편향층

# 개요

**편향층(perverse sheaf)** 은 특이점이 있는 복소 대수다양체 위에서, 층 복합체의 코호몰로지 차수를 특이점이 이루는 부분의 차원에 맞춰 제한한 대상이다. 복소 사영직선의 두 점을 한 점으로 붙인 곡선은 코호몰로지의 차원이 차수 $0,1,2$ 에서 $1,1,1$ 이다. 닫힌 곡면이면 차수 $1$ 의 코호몰로지에 [Poincaré 쌍대성](poincare-duality.md)이 비퇴화 교대 쌍을 주므로 그 차원이 짝수여야 하는데, 이 곡선에서는 $1$ 이라서 쌍대성이 성립하지 않는다.

편향층 가운데 기약인 교차 코호몰로지 복합체를 상수층 대신 쓰면 이 곡선의 코호몰로지가 $1,0,1$ 이 되어 쌍대성이 다시 성립한다.

# 직관

복소 사영직선 $\mathbb P^1$ 의 두 점 $a,b$ 를 붙여 마디 하나가 있는 곡선 $C$ 를 만들고, 붙이는 사상을 $\pi:\mathbb P^1\to C$ 라 한다. $C$ 의 마디를 지나는 고리는 $\mathbb P^1$ 위에서 $a$ 에서 $b$ 로 가는 길이라서 닫히지 않는다. 이 고리가 $C$ 의 차수 $1$ 코호몰로지를 한 차원 만들어 $C$ 의 코호몰로지가 $1,1,1$ 이다.

상수층 $\mathbb C_C$ 는 마디의 줄기가 $\mathbb C$ 하나다. 마디로 들어오는 두 가지에서 온 값을 같은 값으로 묶었기 때문에 고리가 생긴다. 줄기를 가지마다 하나씩, 곧 마디에서 $\mathbb C^2$ 로 두면 이 층은 $\pi_\ast\mathbb C_{\mathbb P^1}$ 이고, 그 코호몰로지는 $\mathbb P^1$ 의 것 $1,0,1$ 이다.

두 층의 차이는 마디에 놓인 줄기 하나다. 줄기마다 대각사상 $\mathbb C\to\mathbb C^2$ 를 보면 다음 완전열이 있다.

$$
0\to\mathbb C_C\to\pi_\ast\mathbb C_{\mathbb P^1}\to\mathbb C_{\lbrace a\rbrace}\to 0
$$

$\mathbb C_{\lbrace a\rbrace}$ 는 마디에만 줄기 $\mathbb C$ 가 있는 층이다. 편향층의 범주에서는 이 열이 차수를 하나 옮긴 꼴로 나타난다. 그래서 $\mathbb C_C\lbrack 1\rbrack$ 이 $\pi_\ast\mathbb C_{\mathbb P^1}\lbrack 1\rbrack$ 과 마디의 점 하나를 조성 인자로 갖고, 쌍대성이 성립하는 쪽이 $\pi_\ast\mathbb C_{\mathbb P^1}\lbrack 1\rbrack$ 이다.

# 정의

## 구성가능 복합체

$X$ 는 복소 대수다양체이고, $X$ 위의 $\mathbb C$ 벡터공간 [층](sheaves.md)의 복합체를 [유도 범주](derived-categories.md)에서 다룬다. $X$ 를 매끄러운 국소 닫힌 부분다양체 유한 개로 나눈 분할을 층화(stratification)라 한다. 유계 복합체 $\mathcal F$ 의 코호몰로지 층 $\mathcal H^i(\mathcal F)$ 가 어떤 층화의 각 조각 위에서 유한 차원 국소계이면 $\mathcal F$ 를 **구성가능(constructible)** 이라 하고, 그런 복합체의 범주를 $D^b_c(X)$ 로 쓴다. 직관 절의 층화는 마디 $\lbrace a\rbrace$ 와 나머지 $C\setminus\lbrace a\rbrace$ 다.

## Verdier 쌍대

$D^b_c(X)$ 위의 반변 함자 $\mathbb D$ 를 **Verdier 쌍대(Verdier duality)** 라 한다. 매끄러운 $X$ 의 복소 차원이 $n$ 이면 $\mathbb D(\mathbb C_X)=\mathbb C_X\lbrack 2n\rbrack$ 이고, 점 $p$ 의 층에서는 $\mathbb D(\mathbb C_{\lbrace p\rbrace})=\mathbb C_{\lbrace p\rbrace}$ 다. $X$ 가 콤팩트하면 $\mathbb H^i(X,\mathbb D\mathcal F)$ 는 $\mathbb H^{-i}(X,\mathcal F)$ 의 쌍대 공간이고, 매끄러운 $X$ 에서 이것이 Poincaré 쌍대성이다.

## 편향층

$\mathcal F\in D^b_c(X)$ 가 모든 정수 $i$ 에 대해 다음 두 조건을 만족하면 **편향층** 이라 한다[^1].

$$
\begin{gathered}
\dim_{\mathbb C}\mathrm{supp}\thinspace\mathcal H^{-i}(\mathcal F)\le i \cr
\dim_{\mathbb C}\mathrm{supp}\thinspace\mathcal H^{-i}(\mathbb D\mathcal F)\le i
\end{gathered}
$$

첫 조건을 받침 조건, 둘째 조건을 쌍대 받침 조건이라 한다. 편향층 전체의 범주를 $\mathrm{Perv}(X)$ 로 쓴다.

매끄러운 $X$ 와 국소계 $L$ 에서 $L\lbrack n\rbrack$ 은 편향층이다. 차수 $-n$ 에만 코호몰로지 층이 있고 그 받침의 차원이 $n$ 이며, 쌍대도 같은 꼴이다. 점의 층 $\mathbb C_{\lbrace p\rbrace}$ 는 차수 $0$ 에 차원 $0$ 의 받침을 가지므로 편향층이고, $\mathbb C_{\lbrace p\rbrace}\lbrack 1\rbrack$ 은 쌍대가 차수 $1$ 에 코호몰로지를 가져 편향층이 아니다.

## 교차 코호몰로지 복합체

$Z\subset X$ 는 기약 닫힌 부분다양체, $U\subset Z$ 는 매끄러운 열린 조밀 부분, $L$ 은 $U$ 위의 국소계다. $L\lbrack\dim Z\rbrack$ 을 $Z$ 로 넓힌 편향층 가운데 부분대상도 몫대상도 $Z\setminus U$ 에 받침을 갖지 않는 것이 동형을 빼고 하나 있다. 이것을 **교차 코호몰로지 복합체(intersection cohomology complex)** $\mathrm{IC}(Z,L)$ 이라 한다. $X$ 가 콤팩트하고 차원이 $n$ 일 때 **교차 코호몰로지(intersection cohomology)** 를 다음 식으로 정한다.

$$
\mathrm{IH}^i(X)=\mathbb H^{i-n}(X,\mathrm{IC}(X,\mathbb C))
$$

직관 절의 $C$ 에서는 $\mathrm{IC}(C,\mathbb C)=\pi_\ast\mathbb C_{\mathbb P^1}\lbrack 1\rbrack$ 이고 $\mathrm{IH}^\ast(C)$ 의 차원은 $1,0,1$ 이다.

# 성질

## 아벨 범주

$\mathrm{Perv}(X)$ 는 아벨 범주이고, 모든 대상은 유한 길이를 갖는다[^1]. $D^b_c(X)$ 는 삼각 범주라서 사상의 핵과 여핵이 없지만, 편향층끼리의 사상에서는 고깔을 받침 조건에 따라 잘라 핵과 여핵을 얻는다. 이 자르기를 편향 t 구조(perverse t-structure)라 한다.

직관 절의 완전열은 $\mathrm{Perv}(C)$ 에서 다음 짧은 완전열이 된다.

$$
0\to\mathbb C_{\lbrace a\rbrace}\to\mathbb C_C\lbrack 1\rbrack\to\pi_\ast\mathbb C_{\mathbb P^1}\lbrack 1\rbrack\to 0
$$

층의 완전열을 차수 $1$ 만큼 옮긴 삼각형을 한 번 돌리면 이 꼴이 나온다. 세 항이 모두 편향층이므로 $\mathbb C_C\lbrack 1\rbrack$ 의 조성 인자는 $\mathrm{IC}(C,\mathbb C)$ 와 마디의 점 하나다.

## 기약 대상의 분류

$\mathrm{Perv}(X)$ 의 기약 대상은 기약 닫힌 부분다양체 $Z$ 와 $Z$ 의 매끄러운 열린 부분 위의 기약 국소계 $L$ 의 쌍마다 하나인 $\mathrm{IC}(Z,L)$ 이다[^1]. Verdier 쌍대는 편향층을 편향층으로 보내고, $\mathbb D\thinspace\mathrm{IC}(Z,L)=\mathrm{IC}(Z,L^\vee)$ 다.

## 교차 코호몰로지의 Poincaré 쌍대성

$X$ 가 콤팩트하고 순수 차원 $n$ 이면 $\mathrm{IH}^i(X)$ 와 $\mathrm{IH}^{2n-i}(X)$ 가 서로 쌍대다[^2]. 증명은 $\mathbb D\thinspace\mathrm{IC}(X,\mathbb C)=\mathrm{IC}(X,\mathbb C)$ 라는 데서 시작하고, Verdier 쌍대의 대역 판본에서 바로 나온다. 직관 절의 $C$ 에서 $\mathrm{IH}$ 의 차원 $1,0,1$ 이 이 대칭을 만족한다.

## 분해 정리

$f:Y\to X$ 가 고유 사상이고 $Y$ 가 매끄러운 복소 차원 $m$ 의 다양체이면 $Rf_\ast\mathbb C_Y\lbrack m\rbrack$ 은 $\mathrm{IC}(Z,L)\lbrack k\rbrack$ 꼴들의 직합이다[^1]. $\mathbb C^2$ 의 원점을 부풀린 $f:Y\to\mathbb C^2$ 에서 원점 위의 올은 $\mathbb P^1$ 이고 그 코호몰로지는 차수 $0,2$ 에 한 차원씩이다. 차수 $0$ 은 $\mathbb C_{\mathbb C^2}$ 의 줄기이고 차수 $2$ 가 원점의 점 하나로 남아 다음 분해가 나온다.

$$
Rf_\ast\mathbb C_Y\lbrack 2\rbrack\cong\mathbb C_{\mathbb C^2}\lbrack 2\rbrack\oplus\mathbb C_{\lbrace 0\rbrace}
$$

# 활용

- [D 가군](d-modules.md)의 [Riemann–Hilbert 대응](riemann-hilbert-correspondence.md). 매끄러운 $X$ 위에서 de Rham 함자는 정칙 홀로노믹 $\mathcal D$ 가군(regular holonomic $\mathcal D$-module)의 아벨 범주와 $\mathrm{Perv}(X)$ 의 동치를 준다. Kashiwara 와 Mebkhout 이 증명했다.
- [Kazhdan–Lusztig 다항식](kazhdan-lusztig.md). 깃발다양체의 Schubert 다양체 위 $\mathrm{IC}$ 의 줄기 코호몰로지 차원이 Kazhdan–Lusztig 다항식의 계수이고, [Beilinson–Bernstein 국소화](beilinson-bernstein.md)와 위 대응으로 Verma 가군의 중복도가 계산된다[^3].
- Weil 추측의 판본. 유한체 위에서 같은 정의를 $\ell$ 진 층으로 쓰면, 순수성과 분해 정리로 특이 다양체의 교차 코호몰로지에도 Frobenius 고윳값의 절댓값이 정해진다[^1].

[^1]: A. A. Beilinson, J. Bernstein, and P. Deligne, "Faisceaux pervers", *Astérisque* 100 (1982).

[^2]: M. Goresky and R. MacPherson, "Intersection homology theory", *Topology* 19 (1980), 135–162.

[^3]: D. Kazhdan and G. Lusztig, "Schubert varieties and Poincaré duality", *Proceedings of Symposia in Pure Mathematics* 36 (1980), 185–203.

# 연관 문서

## 선수지식

- [유도 범주](derived-categories.md)
- [층 코호몰로지](sheaf-cohomology.md)

## 더 알아보기

- [Springer 대응](springer-correspondence.md)
- [D 가군](d-modules.md)

#algebraic_topology #algebra #category_theory
