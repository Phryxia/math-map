# 1차 논리의 0-1 법칙

# 개요

**1차 논리의 0-1 법칙(zero-one law for first-order logic)** 은 무작위로 만든 큰 그래프가 어떤 성질을 가질 확률이, 그 성질을 [1차 논리](first-order-logic.md)의 문장으로 적을 수 있으면 정점 수를 늘릴 때 $0$ 이나 $1$ 로 간다는 정리다. 정점 $n$ 개의 두 점마다 동전을 던져 변을 넣으면 삼각형이 있을 확률은 $1$ 로, 고립점이 있을 확률은 $0$ 으로 가지만, 변의 개수가 짝수일 확률은 늘 $1/2$ 이다. 이 정리는 확률이 $0$ 이나 $1$ 로 가는 성질을 "점과 이웃 관계만으로 적히는 성질" 로 가르고, 극한값은 Rado 그래프 하나가 그 성질을 갖는지로 정해진다.

# 직관

[Erdős–Rényi 랜덤 그래프](erdos-renyi-graphs.md) $G(n,\tfrac12)$ 에서 삼각형이 있을 확률을 구하려 한다. 정점을 겹치지 않는 세 점씩 $\lfloor n/3\rfloor$ 묶음으로 나누면 묶음 하나가 삼각형일 확률은 $1/8$ 이고 묶음끼리는 독립이다. 그래서 삼각형이 없을 확률은 $(7/8)^{\lfloor n/3\rfloor}$ 이하이고 $0$ 으로 간다. 고립점이 있을 확률은 $n\cdot 2^{-(n-1)}$ 이하이고 역시 $0$ 으로 간다.

변의 개수는 $\binom n2$ 번 던진 동전의 앞면 수이므로 짝수일 확률이 정확히 $1/2$ 이다. 정점 수가 짝수라는 성질은 $n$ 이 짝수면 확률 $1$, 홀수면 $0$ 이라 수렴하지 않는다. 모든 성질의 확률이 $0$ 이나 $1$ 로 가지는 않는다.

삼각형과 고립점의 계산은 같은 꼴로 적힌다. 고립점이 없다는 것은 어느 점 $x$ 를 골라도 $x$ 와 이웃인 점이 있다는 것이다. 변 $xy$ 가 있을 때 삼각형이 있다는 것은 $x$ 와 $y$ 둘 다와 이웃인 점이 있다는 것이다.

일반적으로 점 $k$ 개를 골라 그중 몇 개와는 이웃이고 나머지와는 이웃이 아닌 점을 요구한다. 나머지 $n-k$ 개의 점이 저마다 확률 $2^{-k}$ 로 요구를 만족하고 서로 독립이므로, 요구가 깨지는 점 $k$ 개의 선택이 하나라도 있을 확률은 $n^k(1-2^{-k})^{n-k}$ 이하이고 $0$ 으로 간다.

$k$ 를 고정하면 큰 그래프는 거의 확실히 이런 요구를 전부 만족한다. 모든 $k$ 의 요구를 만족하는 셀 수 있는 무한 그래프는 [Fraïssé 극한](fraisse-limits.md)의 Rado 그래프(Rado graph) 하나뿐이다. 점과 이웃 관계만으로 적힌 문장은 유한 개의 요구로 참 거짓이 정해지므로, 그 문장의 확률은 Rado 그래프에서 참이면 $1$ 로, 거짓이면 $0$ 으로 간다. 변의 개수의 홀짝은 이런 문장으로 적히지 않는다.

# 정의

## 그래프의 1차 문장

그래프의 **1차 문장(first-order sentence)** 은 정점을 가리키는 변수, 이웃 관계 기호 $E$, 등호, 논리 연결사, 정점 위의 한정사 $\forall$, $\exists$ 로 만든 자유변수 없는 논리식이다. 삼각형이 있다는 성질은 다음 문장이다.

$$
\exists x\thinspace\exists y\thinspace\exists z\thinspace(Exy\wedge Eyz\wedge Ezx)
$$

고립점이 없다는 성질은 $\forall x\thinspace\exists z\thinspace Exz$ 다. 집합이나 개수 위의 한정사는 없으므로 변의 개수의 홀짝은 이 꼴의 문장으로 직접 적히지 않는다.

## 확장 공리

$s,t\ge 0$ 에 대해 **확장 공리(extension axiom)** $E_{s,t}$ 는 다음 문장이다.

$$
\forall x_1\cdots\forall x_s\thinspace\forall y_1\cdots\forall y_t\Bigl(\bigwedge_{i,j}x_i\ne y_j\to\exists z\bigl(\bigwedge_i Ezx_i\wedge\bigwedge_j(z\ne y_j\wedge\neg Ezy_j)\bigr)\Bigr)
$$

곧 겹치지 않는 점 $s$ 개와 $t$ 개를 고르면 앞의 $s$ 개와는 모두 이웃이고 뒤의 $t$ 개와는 이웃이 아닌 다른 점이 있다는 문장이다. 직관 절의 고립점이 없다는 문장은 $E_{1,0}$ 이고, $E_{2,0}$ 은 변 $xy$ 에 삼각형을 이루는 점을 붙인다. Fraïssé 극한의 확장 성질(extension property)을 그래프에서 문장으로 적은 것이 확장 공리들이다.

## 극한 확률

1차 문장 $\varphi$ 의 **극한 확률(limit probability)** 은 극한이 있을 때 다음 값이다.

$$
\mu(\varphi)=\lim_{n\to\infty}\Pr\bigl\lbrack G(n,\tfrac12)\models\varphi\bigr\rbrack
$$

직관 절의 계산은 삼각형 문장의 극한 확률이 $1$, 고립점이 있다는 문장의 극한 확률이 $0$ 이라는 것이다.

# 성질

## 0-1 법칙

모든 1차 문장 $\varphi$ 에 대해 $\mu(\varphi)$ 가 존재하고 $0$ 이나 $1$ 이다.[^1][^2]

증명의 요지는 넷이다. 첫째, 각 확장 공리의 극한 확률은 $1$ 이다. $k=s+t$ 로 두면 다음이 성립한다.

$$
\Pr\bigl\lbrack G(n,\tfrac12)\not\models E_{s,t}\bigr\rbrack\le n^k\bigl(1-2^{-k}\bigr)^{n-k}\longrightarrow 0
$$

둘째, 그래프 공리와 모든 확장 공리로 이루어진 이론 $T$ 의 셀 수 있는 모형은 Rado 그래프와 동형이다. Fraïssé 극한의 앞뒤 논법(back-and-forth argument)이 이것을 보인다.

셋째, $T$ 에는 유한 모형이 없으므로 [모형론](model-theory.md)의 Łoś–Vaught 판정(Łoś–Vaught test)에 따라 $T$ 는 완전하다. 넷째, $T\vdash\varphi$ 이면 콤팩트성 정리(compactness theorem)에 따라 유한 개의 확장 공리가 $\varphi$ 를 함의하고, 그 유한 개가 동시에 성립할 확률이 $1$ 로 가므로 $\mu(\varphi)=1$ 이다. $T\vdash\neg\varphi$ 이면 같은 방법으로 $\mu(\varphi)=0$ 이다.

## 극한 확률의 판정

$\mu(\varphi)=1$ 일 필요충분조건은 Rado 그래프가 $\varphi$ 를 만족하는 것이다. $T$ 가 완전하고 Rado 그래프가 $T$ 의 모형이기 때문이다. $T$ 는 계산 가능하게 나열되는 공리계이고 완전하므로, 주어진 1차 문장의 극한 확률이 $0$ 인지 $1$ 인지를 판정하는 알고리즘이 있다.

## 1차 문장으로 적히지 않는 성질

극한 확률이 없거나 $0$, $1$ 이 아닌 성질은 1차 문장으로 적히지 않는다. 정점 수가 짝수라는 성질은 확률이 $1,0,1,0,\dots$ 으로 오가므로 어떤 1차 문장과도 같지 않다. 변의 개수가 짝수라는 성질도 확률이 $1/2$ 이므로 같다.

## 희박한 무작위 그래프

$p=n^{-\alpha}$, $0\lt\alpha\lt 1$ 인 $G(n,p)$ 에서는 $\alpha$ 가 무리수이면 0-1 법칙이 성립하고, $\alpha$ 가 유리수이면 극한 확률이 $0$ 이나 $1$ 로 가지 않는 1차 문장이 있다.[^3] 유리수 $\alpha=v/e$ 에서는 정점 $v$ 개, 변 $e$ 개인 어떤 부분그래프의 문턱이 바로 $p=n^{-\alpha}$ 이므로, 그 부분그래프가 있다는 문장의 확률이 $0$ 과 $1$ 사이의 값으로 간다.

# 활용

- 1차 논리의 표현력. 유한 구조 위의 질의 가운데 1차 문장으로 적히지 않는 것을 가려내는 데 쓴다. 정점 수의 홀짝이 그 예이고, 데이터베이스의 관계 대수(relational algebra)로 홀짝 질의를 적을 수 없다는 것이 같은 결론이다.
- 다른 관계 구조. Fagin 의 증명은 유한 개의 관계 기호를 가진 언어 위에서 모든 구조를 균등하게 뽑는 경우에 그대로 성립한다. 그래프 대신 유향 그래프나 3항 관계에서도 극한 확률은 $0$ 이나 $1$ 이고, 극한 확률 $1$ 인 문장은 그 언어의 Fraïssé 극한에서 참인 문장이다.
- 거의 모든 그래프의 성질. 확장 공리 $E_{s,t}$ 들은 큰 무작위 그래프가 국소적으로 어떻게 보이는지를 적은 것이고, [준무작위 그래프](quasirandom-graphs.md)는 $G(n,\tfrac12)$ 가 거의 확실히 갖는 성질 가운데 변의 밀도와 4-순환의 개수 같은 개수 조건을 결정론적 그래프에 요구한 것이다.

[^1]: Y. V. Glebskii, D. I. Kogan, M. I. Liogon'kii, V. A. Talanov, *Range and degree of realizability of formulas in the restricted predicate calculus*, Kibernetika **5** (1969), 17–27.

[^2]: R. Fagin, *Probabilities on finite models*, J. Symbolic Logic **41** (1976), 50–58.

[^3]: S. Shelah, J. Spencer, *Zero-one laws for sparse random graphs*, J. Amer. Math. Soc. **1** (1988), 97–115.

# 연관 문서

## 선수지식

- [Erdős–Rényi 랜덤 그래프](erdos-renyi-graphs.md)
- [Fraïssé 극한](fraisse-limits.md)

## 더 알아보기

아직 연결한 문서가 없다.

#logic #combinatorics #probability #graph_theory
