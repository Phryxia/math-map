# Borel 계층

# 개요

**Borel 계층(Borel hierarchy)** 은 열린집합에서 가산 합집합과 여집합을 되풀이해 Borel 집합을 얻을 때, 되풀이한 횟수를 [서수](ordinals.md)로 매긴 계층이다. 계층은 첫 비가산 서수 $\omega_1$ 단계에서 닫힌다. 비가산 Polish 공간에서는 그 아래 단계마다 새 집합이 생긴다. 가산 Polish 공간에서는 모든 부분집합이 한 점 집합들의 가산 합집합이므로 둘째 단계에서 이미 모든 집합이 나온다. 유한 단계는 그 집합을 정의하는 식에서 자연수를 달리는 양화사(quantifier)가 번갈아 나오는 횟수에 대응한다.

# 직관

[측도](measure.md)를 정의할 때 Borel 집합은 "열린집합을 모두 포함하는 가장 작은 $\sigma$ 대수($\sigma$-algebra)" 로 주어진다. 이 정의로는 주어진 집합이 Borel 인지 판정할 수 없고, 판정하려면 그 집합을 열린집합에서 어떤 연산으로 만들었는지 따라가야 한다. 유리수를 $q_0,q_1,q_2,\dots$ 로 나열하면, 한 점 $\lbrace q_n\rbrace$ 은 닫힌집합이므로 $\mathbb Q=\bigcup_n\lbrace q_n\rbrace$ 은 닫힌집합의 가산 합집합이다. [무리수](irrational-numbers.md) 집합은 그 여집합이므로 열린집합의 가산 교집합이다.

연산을 더 여러 번 써야 얻는 집합도 있다. 연속함수열 $f_n\colon\lbrack 0,1\rbrack\to\mathbb R$ 이 수렴하는 점들의 집합 $C$ 를 본다. $k$ 는 $1$ 이상의 자연수이고 $N,m,n$ 은 자연수다. 수렴점 집합은 Cauchy 조건으로 다음과 같다.

$$
C=\bigcap_{k\ge 1}\bigcup_{N}\bigcap_{m,n\ge N}\lbrace x:\lvert f_m(x)-f_n(x)\rvert\le 1/k\rbrace
$$

안쪽 집합은 닫힌집합이므로, $C$ 는 닫힌집합에 가산 교집합, 가산 합집합, 가산 교집합을 차례로 써서 얻는다. 되풀이 횟수를 늘리면 각 단계에서 얻은 집합들의 가산 합집합을 다시 취하는 일이 끝나지 않으므로 유한 단계로는 멈추지 않는다. 단계를 초한으로 이어야 하고, 그 단계를 세는 데 가산 서수를 쓴다.

# 정의

## Polish 공간

[Polish 공간](polish-spaces.md)은 완비 거리로 거리화할 수 있는 가분 위상 공간(separable completely metrizable topological space)이다. 완비(complete)는 Cauchy 수열이 모두 수렴한다는 뜻이고, 가분(separable)은 셀 수 있는 조밀 부분집합이 있다는 뜻이다. $\mathbb R$, $\lbrack 0,1\rbrack$, $\mathbb R^n$, 가분 [Banach 공간](banach-spaces.md)이 그 예다. 열린구간 $(0,1)$ 은 보통 거리로는 완비가 아니지만 Polish 공간이다[^4]. 거리는 [거리 공간](metric-spaces.md)의 뜻이다.

자연수열 전체의 집합 $\mathcal N=\mathbb N^{\mathbb N}$ 에, 두 수열이 처음 달라지는 자리 $n$ 으로 거리 $1/(n+1)$ 을 준 Polish 공간을 **Baire 공간(Baire space)** 이라 한다. 이 이름은 Baire 범주 정리가 성립하는 공간을 가리키는 위상수학의 "Baire 공간" 과 다른 대상이다. 자리를 $0$ 부터 세면 $(1,2,3,4,\dots)$ 와 $(1,2,5,4,\dots)$ 는 자리 $2$ 에서 처음 달라지므로 거리가 $1/3$ 이다.

## 계층

$\omega_1$ 은 첫 비가산 서수, 곧 가산 서수 전체의 집합이다. Polish 공간 $X$ 에서 $\Sigma^0_1$ 은 열린집합 전체다. 가산 서수 $\alpha\ge 1$ 마다 $\Pi^0_\alpha$ 는 $\Sigma^0_\alpha$ 에 든 집합의 여집합 전체다. 가산 서수 $\alpha\ge 2$ 마다 $\Sigma^0_\alpha$ 는, $1\le\beta_n\lt\alpha$ 인 $\Pi^0_{\beta_n}$ 집합 $A_n$ 들의 가산 합집합 전체다.

$$
\Pi^0_\alpha=\lbrace X\setminus A:A\in\Sigma^0_\alpha\rbrace,\qquad
\Sigma^0_\alpha=\Big\lbrace\bigcup_{n\in\mathbb N}A_n:A_n\in\Pi^0_{\beta_n},\thickspace 1\le\beta_n\lt\alpha\Big\rbrace
$$

$\Delta^0_\alpha=\Sigma^0_\alpha\cap\Pi^0_\alpha$ 로 둔다. $\Sigma^0_1$ 이 열린집합, $\Pi^0_1$ 이 닫힌집합, $\Sigma^0_2$ 가 닫힌집합의 가산 합집합, $\Pi^0_2$ 가 열린집합의 가산 교집합이다. 고전적 이름으로 $\Sigma^0_2$ 는 $F\_\sigma$, $\Pi^0_2$ 는 $G\_\delta$ 다. $G\_\delta$ 는 독일어 Gebiet(열린집합)와 Durchschnitt(교집합)에서 온 이름이다[^5].

직관 절의 $\mathbb Q$ 는 닫힌집합 $\lbrace q_n\rbrace$ 의 가산 합집합이므로 $\Sigma^0_2$ 에, 무리수 집합은 $\Pi^0_2$ 에 든다. Baire 범주 정리에 따라 $\mathbb Q$ 는 $\Pi^0_2$ 가 아니다[^5]. 그러므로 $\mathbb Q$ 는 $\Sigma^0_2$ 에 들지만 $\Pi^0_2$ 에는 들지 않는다. 수렴점 집합 $C$ 의 식에서 $f_n$ 이 연속이면 안쪽 교집합은 닫힌집합이고, $\bigcup_N$ 을 거쳐 $\Sigma^0_2$, $\bigcap_k$ 를 거쳐 $\Pi^0_3$ 에 든다.

**Borel 집합(Borel set)** 은 어떤 가산 서수 $\alpha$ 에서 $\Sigma^0_\alpha$ 에 드는 집합이다. $\mathbb Q$ 는 $\alpha=2$ 에서 들므로 Borel 집합이다.

$$
\mathcal B(X)=\bigcup_{\alpha\lt\omega_1}\Sigma^0_\alpha
$$

## 사영 계층의 첫 단계

Polish 공간 $Y$ 와 곱공간 $X\times Y$ 의 Borel 집합 $B$ 가 있어 $A\subseteq X$ 가 $B$ 의 사영(projection)으로 다음과 같이 쓰이면, $A$ 를 **해석적 집합(analytic set)** 이라 한다.

$$
A=\lbrace x\in X:\exists y\in Y\thickspace (x,y)\in B\rbrace
$$

해석적 집합 전체를 $\Sigma^1_1$ 로 쓴다. 해석적 집합의 여집합은 **여해석적 집합(coanalytic set)** 이고 $\Pi^1_1$ 에 든다. $\Delta^1_1=\Sigma^1_1\cap\Pi^1_1$ 이다.

$X=Y=\mathbb R$ 에서 닫힌집합 $B=\lbrace (x,y):y^2=x\rbrace$ 의 사영은 $\lbrack 0,\infty)$ 이므로 $\lbrack 0,\infty)$ 는 해석적 집합이다. 이 예의 $\lbrack 0,\infty)$ 는 닫힌집합이라 이미 Borel 이다.

# 성질

## Baire 공간으로의 환원

모든 비가산 Polish 공간은 서로 Borel 동형이다[^4]. 그러나 Borel 동형은 계층의 단계를 보존하지 않는다. 그래서 단계를 옮길 때는 연속함수의 역상이 $\Sigma^0_\alpha$ 집합을 $\Sigma^0_\alpha$ 집합으로 보낸다는 사실을 쓴다. 이 사실은 $\alpha$ 에 대한 초한 귀납(transfinite induction)으로 보인다. 열린집합의 연속 역상은 열린집합이고, 역상은 여집합과 가산 합집합을 보존하기 때문이다.

## 계층의 닫힘

$\mathcal B(X)$ 는 열린집합을 포함하는 가장 작은 $\sigma$ 대수다. 먼저 가산 합집합에 닫혀 있음을 본다. $A_n\in\Sigma^0_{\alpha_n}$ 이고 $\alpha_n\lt\omega_1$ 이면 $\sup_n\alpha_n\lt\omega_1$ 이다. $A_n$ 은 $\beta\lt\alpha_n$ 인 $\Pi^0_\beta$ 집합들의 가산 합집합이므로, $\bigcup_n A_n$ 은 $\beta\lt\sup_n\alpha_n+1$ 인 $\Pi^0_\beta$ 집합들의 가산 합집합이고 $\Sigma^0_{\sup_n\alpha_n+1}$ 에 든다. 여집합에도 닫혀 있다. $\Sigma^0_\alpha$ 집합의 여집합은 $\Pi^0_\alpha$ 에 들고, $\Pi^0_\alpha$ 집합은 그 자신 하나의 합집합으로 $\Sigma^0_{\alpha+1}$ 에 든다. 거꾸로, 열린집합을 포함하는 $\sigma$ 대수는 모두 $\alpha$ 에 대한 초한 귀납으로 모든 $\Sigma^0_\alpha$ 를 포함하므로, $\mathcal B(X)$ 가 가장 작은 것이다.

$\omega_1$ 이 정칙(regular) [기수](cardinality.md)라는 것, 곧 가산 개의 가산 서수의 상한이 다시 가산이라는 것이 이 단계를 준다. 이 사실의 증명은 각 서수에서 자연수와의 전단사를 하나씩 고르므로 가산 선택을 쓴다([선택공리](axiom-of-choice.md)).

## 단계마다 새 집합이 생긴다

비가산 Polish 공간에서 $\alpha\lt\beta\lt\omega_1$ 이면 $\Sigma^0_\alpha\subsetneq\Sigma^0_\beta$ 이고 $\Sigma^0_\alpha\ne\Pi^0_\alpha$ 다[^1]. 증명은 보편집합(universal set)과 대각화(diagonalization)다. 각 $\alpha$ 마다 $U\subseteq\mathcal N\times X$ 가 $\Sigma^0_\alpha$ 에 들고 모든 $\Sigma^0_\alpha$ 집합 $A$ 에 대해 $A=\lbrace x:(z,x)\in U\rbrace$ 인 $z$ 가 있게 잡을 수 있다. $X=\mathcal N$ 으로 두고 $D=\lbrace z:(z,z)\notin U\rbrace$ 를 본다. 함수 $z\mapsto(z,z)$ 는 연속이므로 $D$ 의 여집합은 $U$ 의 연속 역상이고, 따라서 $\Sigma^0_\alpha$ 에 든다. 그러므로 $D\in\Pi^0_\alpha$ 다. $D$ 가 $\Sigma^0_\alpha$ 에 들면 $D=\lbrace z:(z_0,z)\in U\rbrace$ 인 $z_0$ 에서 $z_0\in D\iff z_0\notin D$ 가 나와 모순이다. 그래서 $\Sigma^0_\alpha\ne\Pi^0_\alpha$ 다. $\beta\gt\alpha$ 이면 $\Sigma^0_\alpha$ 와 $\Pi^0_\alpha$ 가 모두 $\Sigma^0_\beta$ 에 든다. 그래서 $\Sigma^0_\alpha=\Sigma^0_\beta$ 이면 $\Pi^0_\alpha\subseteq\Sigma^0_\alpha$ 가 되고, 여집합을 취하면 $\Sigma^0_\alpha=\Pi^0_\alpha$ 가 나와 모순이다.

## 사영과 Suslin 정리

Borel 집합의 연속상은 해석적이다[^6]. 비가산 Polish 공간에는 Borel 이 아닌 해석적 집합이 있다. 사영은 $\exists y$ 를 붙이는 연산이고 이 양화사는 비가산 집합 위를 달리므로 가산 합집합으로 대신할 수 없다.

Suslin 정리(Suslin's theorem)는 Polish 공간에서 $\Delta^1_1=\mathcal B(X)$ 라는 정리다. 곧 해석적이면서 여해석적인 집합은 Borel 이다[^2].

증명은 Lusin 분리 정리(Lusin separation theorem)를 거친다. 서로소인 두 해석적 집합은 한쪽을 포함하고 다른 쪽과 서로소인 Borel 집합으로 분리된다[^6]. $A$ 가 해석적이면서 여해석적이면 $A$ 와 $X\setminus A$ 는 서로소인 해석적 집합이다. 그러므로 $A$ 를 포함하고 $X\setminus A$ 와 서로소인 Borel 집합이 있는데, 그런 집합은 $A$ 자신뿐이다.

## 효과적 계층

앞에서 쓴 $\Sigma^0_\alpha$ 는 문헌에서 굵은 글씨(boldface)로 쓰고, 효과적 계층(effective hierarchy)은 같은 기호를 보통 글씨(lightface)로 쓴다[^7]. 효과적 계층은 가산 합집합의 지표를 임의로 두는 대신 [계산 가능성](computability.md)의 뜻에서 계산 가능한 함수로 준다. 이 판본에서 $\Delta^1_1$ 은 [초산술적 계층](hyperarithmetical-hierarchy.md)의 초산술적 집합(hyperarithmetical set) 전체 $\mathrm{HYP}$ 와 같고, 이것이 Suslin 정리의 계산 가능성 판본이다[^3]. [해석적 계층](analytical-hierarchy.md)의 $\Sigma^1_n$ 은 같은 지표를 자연수 집합 위에서 읽은 것이고, [사영 계층](projective-hierarchy.md)은 그것을 Polish 공간 위에서 읽은 것이다.

# 활용

- Baire 범주 정리에 따르면 완비 거리 공간에서 조밀(dense) 열린집합들의 가산 교집합은 조밀하다([Baire 범주 정리](baire-category.md)). 이 집합은 $\Pi^0_2$ 다. 위상에서 "거의 모든 점" 을 말할 때 쓰는 여빈약 집합(comeager set)은 이런 집합을 포함하는 집합이다.
- 위상 공간에서 거리 공간으로 가는 함수가 연속인 점들의 집합은, 함수가 무엇이든 $\Pi^0_2$ 다[^5]. 연속함수열의 수렴점 집합은 정의 절에서 본 것처럼 $\Pi^0_3$ 이다. [가측함수](measurable-functions.md)와 [Baire 함수](baire-functions.md)도 이 단계로 분류된다.
- 사건열 $A_n$ 에 대해 $\limsup_n A_n=\bigcap_N\bigcup_{n\ge N}A_n$ 은 [Kolmogorov 0-1 법칙](kolmogorov-zero-one-law.md)이 다루는 꼬리 사건(tail event)의 예이고, 각 $A_n$ 이 열린집합이면 $\Pi^0_2$ 다.

[^1]: A. S. Kechris, *Classical Descriptive Set Theory*, Graduate Texts in Mathematics 156, Springer (1995), ISBN 978-0-387-94374-9, DOI 10.1007/978-1-4612-4190-4.

[^2]: Y. N. Moschovakis, *Descriptive Set Theory*, 2판, Mathematical Surveys and Monographs 155, American Mathematical Society (2009), ISBN 978-1-4704-7987-9, 2E절 The Suslin Theorem.

[^3]: Moschovakis, 같은 책, 7B절 The Suslin-Kleene Theorem. https://www.math.ucla.edu/~ynm/lectures/dst2009/dst2009.pdf

[^4]: Polish space, Wikipedia. https://en.wikipedia.org/wiki/Polish_space

[^5]: Gδ set, Wikipedia. https://en.wikipedia.org/wiki/G%CE%B4_set

[^6]: Analytic set, Wikipedia. https://en.wikipedia.org/wiki/Analytic_set

[^7]: Borel hierarchy, Wikipedia. https://en.wikipedia.org/wiki/Borel_hierarchy

# 연관 문서

## 선수지식

- [Polish 공간](polish-spaces.md)
- [서수](ordinals.md)
- [측도](measure.md)

## 더 알아보기

- [사영 계층](projective-hierarchy.md)

#set_theory #topology #measure_theory #logic
