# 1차 논리의 0-1 법칙

# 개요

**1차 논리의 0-1 법칙(zero-one law for first-order logic)** 은 무작위로 만든 큰 그래프가 어떤 성질을 가질 확률이, 그 성질을 [1차 논리](first-order-logic.md)의 문장으로 적을 수 있으면 정점 수를 늘릴 때 $0$ 이나 $1$ 로 간다는 정리다. 정점 $n$ 개 가운데 두 점마다 독립으로 동전을 던져 앞면이면 변을 넣으면, 삼각형이 있을 확률은 $1$ 로, 고립점(isolated vertex)이 있을 확률은 $0$ 으로 가지만, 변의 개수가 짝수일 확률은 늘 $1/2$ 이다. 이 정리는 1차 문장으로 적히는 성질의 확률이 모두 $0$ 이나 $1$ 로 간다는 것을 보이고, 극한값은 모든 확장 조건을 만족하는 셀 수 있는 무한 그래프인 Rado 그래프(Rado graph)가 그 성질을 갖는지로 정해진다. 거꾸로 확률이 $0$ 이나 $1$ 로 가는 성질이 모두 1차 문장으로 적히지는 않는다. 그래프가 연결되어 있다는 성질은 확률이 $1$ 로 가지만 1차 문장으로 적히지 않는다.

# 직관

[Erdős–Rényi 랜덤 그래프](erdos-renyi-graphs.md) $G(n,\tfrac12)$ 에서 삼각형이 있을 확률을 구하려 한다. 정점을 겹치지 않는 세 점씩 $\lfloor n/3\rfloor$ 묶음으로 나누면 묶음 하나가 삼각형일 확률은 $1/8$ 이고 묶음끼리는 독립이다. 그래서 삼각형이 없을 확률은 $(7/8)^{\lfloor n/3\rfloor}$ 이하이고 $0$ 으로 간다. 고립점이 있을 확률은 $n\cdot 2^{-(n-1)}$ 이하이고 역시 $0$ 으로 간다.

변의 개수는 $\binom n2$ 번 던진 동전의 앞면 수이므로 짝수일 확률이 정확히 $1/2$ 이다. 정점 수가 짝수라는 성질은 $n$ 이 짝수면 확률 $1$, 홀수면 $0$ 이라 수렴하지 않는다. 모든 성질의 확률이 $0$ 이나 $1$ 로 가지는 않는다.

고립점이 없다는 성질과 삼각형이 있다는 성질은 같은 꼴의 조건으로 바꿔 쓸 수 있다. 고립점이 없다는 것은 어느 점 $x$ 를 골라도 $x$ 와 이웃인 점이 있다는 것이다. 이웃인 두 점 $x$, $y$ 를 품은 삼각형이 있다는 것은 $x$ 와 $y$ 둘 다와 이웃인 점이 있다는 것이다.

일반적으로 점 $k$ 개를 고르고, 그 가운데 $s$ 개와는 이웃이고 나머지 $t=k-s$ 개와는 이웃이 아닌 점을 요구한다. 고른 $k$ 개 밖의 점 $n-k$ 개는 저마다 확률 $2^{-k}$ 로 요구를 만족하고 서로 독립이다. 그래서 고른 $k$ 개에 대해 요구를 만족하는 점이 하나도 없을 확률은 $(1-2^{-k})^{n-k}$ 이다. 순서를 매겨 고르는 방법은 $n^k$ 개 이하이므로, 요구를 만족하는 점이 없는 선택이 하나라도 있을 확률은 $n^k(1-2^{-k})^{n-k}$ 이하이고 $n\to\infty$ 에서 $0$ 으로 간다.

$k$ 를 고정하면 큰 그래프는 거의 확실히 이런 요구를 전부 만족한다. 모든 $k$ 의 요구를 만족하는 셀 수 있는 무한 그래프는 동형인 것을 같게 보면 하나뿐이고, 이것이 [Fraïssé 극한](fraisse-limits.md) 문서의 Rado 그래프다. 점과 이웃 관계만으로 적힌 문장은 이 요구들 가운데 유한 개가 성립하면 참 거짓이 정해지고, 그 까닭은 성질 절의 증명이 보인다. 그래서 그 문장의 확률은 Rado 그래프에서 참이면 $1$ 로, 거짓이면 $0$ 으로 간다.

# 정의

## 그래프의 1차 문장

그래프의 **1차 문장(first-order sentence)** 은 정점을 가리키는 변수, 이웃 관계 기호 $E$, 등호, 논리 연결사(logical connective), 정점 위의 한정사(quantifier) $\forall$, $\exists$ 로 만든 논리식(formula) 가운데 자유변수(free variable)가 없는 것이다. 삼각형이 있다는 성질은 다음 문장이다.

$$
\exists x\thinspace\exists y\thinspace\exists z\thinspace(Exy\wedge Eyz\wedge Ezx)
$$

고립점이 없다는 성질은 $\forall x\thinspace\exists z\thinspace Exz$ 다. 집합이나 개수 위의 한정사가 없으므로 변의 개수를 세는 문장을 바로 쓸 수는 없다. 다른 방법으로도 적을 수 없다는 것은 성질 절의 0-1 법칙에서 따라 나온다.

## 확장 공리

$s,t\ge 0$ 에 대해 **확장 공리(extension axiom)** $E_{s,t}$ 는 다음 문장이다.

$$
\forall x_1\cdots\forall x_s\thinspace\forall y_1\cdots\forall y_t\Bigl(\bigwedge_{i,j}x_i\ne y_j\to\exists z\bigl(\bigwedge_i Ezx_i\wedge\bigwedge_j(z\ne y_j\wedge\neg Ezy_j)\bigr)\Bigr)
$$

여기서 $i$ 는 $1,\dots,s$ 를, $j$ 는 $1,\dots,t$ 를 돌고, 빈 논리곱은 참으로 읽는다. 곧 겹치지 않는 점 $s$ 개와 $t$ 개를 고르면 앞의 $s$ 개와는 모두 이웃이고 뒤의 $t$ 개와는 이웃이 아닌 다른 점이 있다는 문장이다. 직관 절의 고립점이 없다는 문장은 $E_{1,0}$ 이다. $E_{2,0}$ 은 어느 두 점에도 둘 다와 이웃인 점이 있다는 문장이고, 두 점이 이웃이면 그 점과 함께 삼각형을 이룬다. 확장 공리들은 Fraïssé 극한의 확장 성질(extension property)을 그래프의 1차 문장으로 옮긴다.

## 극한 확률

1차 문장 $\varphi$ 의 **극한 확률(limit probability)** 은 극한이 있을 때 다음 값이다.

$$
\mu(\varphi)=\lim_{n\to\infty}\Pr\bigl\lbrack G(n,\tfrac12)\models\varphi\bigr\rbrack
$$

여기서 $G\models\varphi$ 는 그래프 $G$ 에서 문장 $\varphi$ 가 참이라는 뜻이고, $\Pr$ 는 $G(n,\tfrac12)$ 를 뽑는 확률이다. 직관 절의 계산은 삼각형 문장의 극한 확률이 $1$, 고립점이 있다는 문장의 극한 확률이 $0$ 이라는 것이다.

# 성질

## 0-1 법칙

모든 1차 문장 $\varphi$ 에 대해 $\mu(\varphi)$ 가 존재하고 $0$ 이나 $1$ 이다. Glebskii, Kogan, Liogon'kii, Talanov[^1]와 Fagin[^2]이 따로 증명했다.

증명은 다음 순서로 간다. 첫째, 각 확장 공리의 극한 확률은 $1$ 이다. $k=s+t$ 로 두면 다음이 성립한다.

$$
\Pr\bigl\lbrack G(n,\tfrac12)\not\models E_{s,t}\bigr\rbrack\le n^k\bigl(1-2^{-k}\bigr)^{n-k}\longrightarrow 0
$$

둘째, 그래프 공리는 $\forall x\thinspace\neg Exx$ 와 $\forall x\thinspace\forall y\thinspace(Exy\to Eyx)$ 두 문장이다. 이 둘과 모든 $s,t\ge 0$ 의 확장 공리 $E_{s,t}$ 로 이루어진 이론(theory)을 $T$ 라 한다. 첫 공리 덕분에 삼각형 문장의 $x$, $y$, $z$ 는 저절로 서로 다르다. $T$ 의 셀 수 있는 모형(model)은 Rado 그래프와 동형(isomorphic)이다. Fraïssé 극한의 앞뒤 논법(back-and-forth argument)이 이것을 보인다.

셋째, Rado 그래프가 $T$ 의 모형이므로 $T$ 는 무모순이다. 둘째에 따라 $T$ 의 셀 수 있는 모형은 동형인 것 하나뿐이므로 $T$ 는 $\aleph_0$ 범주적이다. $T$ 에는 유한 모형도 없으므로 [모형론](model-theory.md)의 Łoś–Vaught 판정(Łoś–Vaught test)에 따라 $T$ 는 완전하다(complete).

넷째, $T\vdash\varphi$ 는 $\varphi$ 가 $T$ 에서 증명된다는 뜻이다. $T$ 가 완전하므로 $T\vdash\varphi$ 와 $T\vdash\neg\varphi$ 가운데 하나가 성립한다. $T\vdash\varphi$ 이면, 증명은 유한하므로 그래프 공리와 유한 개의 확장 공리만으로 $\varphi$ 가 유도된다. 그래프 공리는 $G(n,\tfrac12)$ 에서 늘 참이고 유한 개의 확장 공리가 동시에 성립할 확률은 $1$ 로 가므로 $\mu(\varphi)=1$ 이다. $T\vdash\neg\varphi$ 이면 같은 방법으로 $\mu(\varphi)=0$ 이다.

## 극한 확률의 판정

$\mu(\varphi)=1$ 일 필요충분조건은 Rado 그래프가 $\varphi$ 를 만족하는 것이다. $T$ 가 완전하고 Rado 그래프가 $T$ 의 모형이기 때문이다. $T$ 의 공리는 계산 가능하게 나열되고(computably enumerable) $T$ 는 완전하므로, 주어진 1차 문장의 극한 확률이 $0$ 인지 $1$ 인지를 판정하는 알고리즘이 있다.

## 1차 문장으로 적히지 않는 성질

극한 확률이 없거나 $0$, $1$ 이 아닌 성질은 1차 문장으로 적히지 않는다. 정점 수가 짝수라는 성질은 $n=1,2,3,\dots$ 에서 확률이 $0,1,0,1,\dots$ 로 오가므로 어떤 1차 문장과도 같지 않다. 변의 개수가 짝수라는 성질도 확률이 $1/2$ 이므로 같다.

## 희박한 무작위 그래프

희박한 무작위 그래프(sparse random graph) $G(n,p)$, $p=n^{-\alpha}$, $0\lt\alpha\lt 1$ 에서는 $\alpha$ 가 무리수이면 0-1 법칙이 성립하고, $\alpha$ 가 유리수이면 극한 확률이 $0$ 이나 $1$ 로 가지 않는 1차 문장이 있다.[^3] 유리수 $\alpha=2/3$ 에서는 완전그래프 $K_4$ 가 부분그래프로 있다는 문장이 그 예다. $p=n^{-2/3}$ 이면 $K_4$ 복사본 개수의 기댓값은 $\binom n4p^6$ 이고 $1/24$ 로 간다. $K_4$ 가 없을 확률은 $e^{-1/24}$ 로 가므로[^4], 이 문장의 확률은 $1-e^{-1/24}\approx 0.04$ 로 가서 $0$ 도 $1$ 도 아니다.

# 활용

- 1차 논리의 표현력. 질의(query)는 데이터베이스를 받아 답을 내는 연산이다. 유한 구조 위의 질의 가운데 1차 문장으로 적히지 않는 것을 가려내는 데 쓴다. 정점 수의 홀짝이 그 예다. Codd 정리(Codd's theorem)에 따라 관계 대수(relational algebra)로 적히는 질의는 1차 문장으로 적히는 질의와 같으므로[^5], 관계 대수로도 홀짝 질의를 적을 수 없다.
- 다른 관계 구조. Fagin 의 정리[^2]는 함수 기호와 상수 기호가 없고 관계 기호가 유한 개인 언어에서, 원소가 $\lbrace 1,\dots,n\rbrace$ 인 구조를 모두 같은 확률로 뽑는 경우의 정리다. 그래프 대신 유향 그래프나 3항 관계에서도 극한 확률은 $0$ 이나 $1$ 이고, 극한 확률 $1$ 인 문장은 그 언어의 Fraïssé 극한에서 참인 문장이다.
- 거의 모든 그래프의 성질. 확장 공리 $E_{s,t}$ 들은 큰 무작위 그래프가 국소적으로 어떻게 보이는지를 적은 것이고, [준무작위 그래프](quasirandom-graphs.md)는 $G(n,\tfrac12)$ 가 거의 확실히 갖는 성질 가운데 변의 밀도와 길이 4 인 순환(4-cycle)의 개수 같은 개수 조건을 결정론적 그래프에 요구한 것이다.

[^1]: Y. V. Glebskii, D. I. Kogan, M. I. Liogon'kii, V. A. Talanov, *Range and degree of realizability of formulas in the restricted predicate calculus*, Kibernetika **5** (1969), no. 2, 17–27. 영역본 Cybernetics **5** (1969), 142–154, DOI 10.1007/BF01071084.

[^2]: R. Fagin, *Probabilities on finite models*, J. Symbolic Logic **41** (1976), 50–58, DOI 10.2307/2272945.

[^3]: S. Shelah, J. Spencer, *Zero-one laws for sparse random graphs*, J. Amer. Math. Soc. **1** (1988), 97–115, DOI 10.1090/S0894-0347-1988-0924703-8.

[^4]: J. Spencer, https://cs.nyu.edu/spencer/papers/jslpapersubm.pdf . p = c·n^(−2/3) 에서 K₄ 가 없을 확률이 exp(−c⁶/24) 로 간다.

[^5]: https://en.wikipedia.org/wiki/Codd%27s_theorem

# 연관 문서

## 선수지식

- [Erdős–Rényi 랜덤 그래프](erdos-renyi-graphs.md)
- [Fraïssé 극한](fraisse-limits.md)

## 더 알아보기

아직 연결한 문서가 없다.

#logic #combinatorics #probability #graph_theory
