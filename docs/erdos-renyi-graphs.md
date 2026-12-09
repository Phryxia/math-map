# Erdős–Rényi 랜덤 그래프

# 개요

**Erdős–Rényi 랜덤 그래프(Erdős–Rényi random graph)** 는 정점 $n$ 개의 가능한 간선마다 동전을 던져 확률 $p$ 로 넣고 빼서 만든 그래프다. 사람 천 명 가운데 두 사람마다 확률 $p$ 로 서로 안다고 할 때, 소문이 모두에게 퍼지려면 그래프가 연결되어야 한다. $p$ 를 조금씩 키우면 연결될 확률이 서서히 오르지 않고 어떤 값 근처에서 거의 $0$ 에서 거의 $1$ 로 바뀐다. 이 그래프 모형은 그런 값을 계산해, 연결성에서는 $p=\log n/n$ 근처임을 보인다.

# 직관

정점 $n$ 개에 간선을 확률 $p$ 로 독립하게 넣었을 때 그래프가 연결될 확률을 알려 한다. 연결성을 직접 다루는 대신 연결을 막는 가장 작은 장애인 고립점부터 센다. 정점 하나가 고립될 확률은 $(1-p)^{n-1}$ 이므로 고립점의 개수를 $X$ 라 하면 기댓값이 아래와 같다.

$$
\mathbb E\lbrack X\rbrack=n(1-p)^{n-1}\approx n\thinspace e^{-pn}
$$

$p=(\log n+c)/n$ 을 넣으면 $\mathbb E\lbrack X\rbrack\to e^{-c}$ 로 수렴하고, $c$ 를 크게 하면 이 값이 $0$ 으로 가고 작게 하면 커진다. 개수는 정수이므로 $\Pr\lbrack X\ge 1\rbrack\le\mathbb E\lbrack X\rbrack$ 이고, 기댓값이 $0$ 으로 가면 $X\ge 1$ 일 확률도 $0$ 으로 간다. 반대로 기댓값이 커질 때 $X\ge 1$ 이라고 말하려면 기댓값만으로는 부족한데, 몇 안 되는 경우에 $X$ 가 아주 크면 기댓값이 커져도 대부분의 그래프에서 $X=0$ 일 수 있다. 분산을 재서 그런 쏠림이 없음을 보이면 $X\ge 1$ 이 따라오고, 두 계산을 합치면 $p=(\log n+c)/n$ 을 지나면서 고립점이 사라진다.

# 정의

## 두 모형

$G(n,p)$ 는 정점 집합 $\lbrace 1,\dots,n\rbrace$ 위에서 $\binom n2$ 개의 간선 각각을 서로 독립하게 확률 $p$ 로 넣어 얻는 랜덤 그래프다. $G(n,m)$ 은 간선이 정확히 $m$ 개인 그래프 전체에서 하나를 균등하게 뽑은 것이다. $n=3$ 이면 $G(3,p)$ 가 삼각형일 확률은 $p^3$ 이고, $G(3,2)$ 는 경로 세 개 가운데 하나를 확률 $1/3$ 씩 고른 것이다.

## 문턱

그래프의 성질 $\mathcal P$ 가 **단조(monotone)** 라는 것은 간선을 더해도 성질이 유지된다는 뜻이다. 연결성, 부분그래프 $H$ 의 포함, [Hamilton 순환](hamiltonian-cycles.md)의 존재가 그렇고, 간선이 정확히 하나라는 성질은 단조가 아니다.

단조 성질 $\mathcal P$ 에 대해 함수 $p^{\ast}(n)$ 이 **문턱(threshold)** 이라는 것은 다음 두 조건이 성립한다는 뜻이다.

$$
p/p^{\ast}\to 0\thinspace\Rightarrow\thinspace \Pr\lbrack G(n,p)\in\mathcal P\rbrack\to 0,\qquad
p/p^{\ast}\to\infty\thinspace\Rightarrow\thinspace \Pr\lbrack G(n,p)\in\mathcal P\rbrack\to 1
$$

삼각형을 포함하는 성질의 문턱은 $1/n$ 이고, 연결성의 문턱은 $\log n/n$ 이다. 둘 다 아래 성질 절에서 계산한다.

# 성질

## 문턱의 존재

자명하지 않은 단조 성질은 모두 문턱을 갖는다.[^1]

## 두 모형의 관계

$m\approx p\binom n2$ 이면 두 모형에서 성립하는 단조 성질이 대체로 같아, 계산이 쉬운 $G(n,p)$ 에서 보이고 $G(n,m)$ 으로 옮긴다.

## 1차 적률법과 2차 적률법

음이 아닌 정수값 [확률변수](random-variables.md) $X$ 에 대해 [Markov 부등식](concentration-inequalities.md)이

$$
\Pr\lbrack X\ge 1\rbrack\thinspace\le\thinspace\mathbb E\lbrack X\rbrack
$$

을 주고, [Chebyshev 부등식](chebyshev-inequality.md)이

$$
\Pr\lbrack X=0\rbrack\thinspace\le\thinspace\frac{\mathrm{Var}\lbrack X\rbrack}{(\mathbb E\lbrack X\rbrack)^2}
$$

을 준다. 앞의 것으로 $\mathbb E\lbrack X\rbrack\to 0$ 일 때 $X=0$ 이 거의 확실함을 얻고, 뒤의 것으로 $\mathrm{Var}\lbrack X\rbrack=o((\mathbb E\lbrack X\rbrack)^2)$ 일 때 $X\ge 1$ 이 거의 확실함을 얻는다. 앞의 논법을 1차 적률법(first moment method), 뒤의 논법을 2차 적률법(second moment method)이라 하고, 직관 절의 고립점 계산이 이 두 단계다. Chebyshev 부등식 대신 [Paley–Zygmund 부등식](paley-zygmund-inequality.md)을 쓰면 분산이 평균의 제곱과 같은 크기일 때도 양의 하한이 남는다.

## 부분그래프의 문턱

정점 $v$ 개, 간선 $e$ 개인 그래프 $H$ 에 대해 밀도를 $\rho(H)=e/v$ 로 두고

$$
m(H)=\max\lbrace \rho(H')\thinspace :\thinspace H'\subseteq H,\thinspace H'\ne\varnothing\rbrace
$$

로 둔다. $H$ 를 부분그래프로 포함하는 성질의 문턱은 $n^{-1/m(H)}$ 이다.[^2]

1차 적률법 쪽은 세기로 나온다. $G(n,p)$ 에 들어 있는 $H$ 의 복사본 개수 $X$ 는 $\mathbb E\lbrack X\rbrack=\Theta(n^{v}p^{e})$ 이고, $p\ll n^{-v/e}$ 이면 이 값이 $0$ 으로 간다. $H$ 의 부분그래프 가운데 밀도가 가장 큰 것이 먼저 사라지므로 지수에 $m(H)$ 가 들어간다. 2차 적률법 쪽은 두 복사본이 간선을 공유하는 경우를 공유하는 부분그래프별로 나누어 세면 분산이 작음이 나온다.

## 연결성

$p=(\log n+c_n)/n$ 이라 하자. $c_n\to-\infty$ 이면 $G(n,p)$ 가 연결일 확률이 $0$ 으로 가고, $c_n\to\infty$ 이면 $1$ 로 간다. $c_n\to c$ 로 수렴하면 연결일 확률이 $e^{-e^{-c}}$ 로 간다.[^3]

고립점의 개수는 위의 두 적률법으로 처리된다. 고립점이 없는데 연결이 아니라면 크기가 $2$ 이상 $n/2$ 이하인 성분이 있고, 그런 성분이 하나라도 있을 확률은 크기별로 합을 잡으면 $0$ 으로 간다. 따라서 연결성의 문턱이 고립점이 사라지는 자리와 같다.

## 거대 성분

$p=c/n$ 으로 두면 평균 차수가 $c$ 에 가깝다. $c\lt 1$ 이면 최대 성분의 크기가 $O(\log n)$ 이고, $c\gt 1$ 이면 크기가 $\theta(c)\thinspace n$ 인 성분이 하나 있고 나머지 성분은 전부 $O(\log n)$ 이다. 여기서 $\theta(c)$ 는

$$
\theta=1-e^{-c\theta}
$$

의 양의 해다.[^4] 한 정점에서 시작해 이웃을 훑어 나가는 과정을 자식 수의 평균이 $c$ 인 분기 과정(branching process)으로 근사하면, $c$ 가 $1$ 을 넘을 때 그 과정이 영원히 이어질 확률이 $\theta(c)$ 이고 그것이 성분 크기의 비율로 나타난다.

# 활용

- 확률적 방법의 모형. 성질을 만족하는 그래프의 존재를 보일 때 $G(n,p)$ 를 뽑아 확률이 양수임을 보인다. Ramsey 수(Ramsey number)의 하한과 둘레(girth)가 크면서 채색수(chromatic number)도 큰 그래프의 구성이 [확률적 방법](probabilistic-method.md)의 표준 예다.
- 알고리즘의 평균 분석. 입력 그래프를 $G(n,p)$ 에서 뽑았다고 가정하면 최악의 경우와 다른 실행시간이 나온다. [그래프 동형](graph-isomorphism.md) 판정과 색칠에서 평균적으로 빠른 절차의 근거가 된다.
- 실제 네트워크와의 차이. $G(n,p)$ 의 차수 분포는 [이항분포](binomial-distribution.md)라 꼬리가 지수적으로 얇고, 삼각형의 개수가 정점 수에 비해 적다. 관측되는 네트워크의 두꺼운 꼬리와 높은 뭉침을 설명하지 못하므로 기준선으로 쓰인다.

[^1]: B. Bollobás, A. Thomason, *Threshold functions*, Combinatorica **7** (1987), 35–38.

[^2]: 표준 서술은 S. Janson, T. Łuczak, A. Ruciński, *Random Graphs*, Wiley (2000) 3 장이다.

[^3]: P. Erdős, A. Rényi, *On random graphs I*, Publ. Math. Debrecen **6** (1959), 290–297.

[^4]: P. Erdős, A. Rényi, *On the evolution of random graphs*, Publ. Math. Inst. Hungar. Acad. Sci. **5** (1960), 17–61.

# 연관 문서

## 선수지식

- [확률적 방법](probabilistic-method.md)

## 더 알아보기

### 다른 무작위 모형

- [침투](percolation.md)
- [구성 모형](configuration-model.md)
- [확률적 블록 모형](stochastic-block-model.md)

### 확률의 계산과 문제

- [Janson 부등식](janson-inequality.md)
- [편향 Maker–Breaker 게임](biased-maker-breaker-games.md)
- [숨긴 클릭 문제](planted-clique.md)
- [준무작위 그래프](quasirandom-graphs.md)
- [1차 논리의 0-1 법칙](first-order-zero-one-law.md)

#combinatorics #probability #graph_theory
