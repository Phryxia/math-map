# c 성분

# 개요

**c 성분(c-component, confounded component)** 은 측정하지 않은 공통 원인으로 서로 이어진 변수들의 묶음이다. 흡연과 폐암에 함께 영향을 주는 유전 요인을 측정하지 못했으면 흡연과 폐암은 한 묶음에 들고, 흡연이 쌓는 타르는 그 요인과 무관하므로 다른 묶음에 든다. 관찰 분포를 묶음마다 하나씩 인수로 쪼개면, 흡연을 개입으로 정했을 때의 분포를 관찰 자료로 구할 수 있는지가 흡연의 자식이 흡연과 같은 묶음에 드는지로 판정할 수 있다.

# 직관

[do 계산법](do-calculus.md) 문서의 직관 절의 예를 그대로 쓴다. 흡연 $T$ 가 타르 $M$ 을 늘리고, 타르가 폐암 $Y$ 를 일으키며, 측정하지 않은 유전 요인 $U$ 가 $T$ 와 $Y$ 에 함께 영향을 준다. 측정한 변수의 결합분포를 순서 $T,M,Y$ 로 쪼개면 다음 등식이 나온다.

$$
P(t,m,y)=P(t)\thinspace P(m\mid t)\thinspace P(y\mid t,m)
$$

$U$ 가 영향을 주는 $T$ 와 $Y$ 의 인수 $P(t)$, $P(y\mid t,m)$ 를 한 묶음으로, $M$ 의 인수 $P(m\mid t)$ 를 다른 묶음으로 모은다. 모두 흡연하게 하면 $T$ 를 정하는 규칙만 바뀌므로 $M$ 의 묶음 $P(m\mid t)$ 는 그대로이고, $T$ 와 $Y$ 의 묶음에서는 $T$ 를 지워야 한다. $T$ 의 자식 $M$ 이 그 묶음 밖에 있으므로 그 묶음을 $t$ 에 대해 더하면 $T$ 를 지울 수 있다. 그 결과가 다음 식이고, 합은 $t'$ 의 모든 값에 걸친다.

$$
P(m,y\mid\mathrm{do}(t))=P(m\mid t)\sum P(t')\thinspace P(y\mid t',m)
$$

이 식을 $m$ 에 대해 더하면 do 계산법 문서의 앞문 공식이 나온다. 그 문서의 수치로는 모두 흡연하게 했을 때 폐암 확률이 $0.1205$ 다.

# 정의

측정한 변수 $V=\lbrace V_1,\dots,V_n\rbrace$ 위의 인과 그래프에서 측정하지 않은 변수는 정점으로 두지 않고, 그 변수가 함께 영향을 주는 두 측정 변수를 양방향 간선 $V_i\leftrightarrow V_j$ 로 잇는다. 이런 그래프를 반Markov 모형(semi-Markovian model)의 그래프라 한다. 직관 절의 그래프는 $T\to M\to Y$ 와 $T\leftrightarrow Y$ 다.

양방향 간선만 남겼을 때의 연결 성분을 **c 성분** 이라 한다. 직관 절의 c 성분은 $\lbrace T,Y\rbrace$ 와 $\lbrace M\rbrace$ 이다.

$S\subseteq V$ 에 대해 $V\setminus S$ 를 개입으로 정했을 때 $S$ 의 분포를 $S$ 의 **c 인수(c-factor)** 라 하고[^1], 다음 식으로 적는다.

$$
Q\lbrack S\rbrack=P(s\mid\mathrm{do}(v\setminus s))
$$

직관 절에서 $M$ 의 c 인수는 $P(m\mid\mathrm{do}(t,y))$ 이고, 이것은 $P(m\mid t)$ 와 같다.

# 성질

## c 성분 분해

$V$ 의 c 성분을 $S_1,\dots,S_k$ 라 하면 관찰 분포는 c 인수의 다음 곱으로 쪼개지고[^1], 곱은 $j=1$ 부터 $k$ 까지 걸친다.

$$
P(v)=\prod Q\lbrack S_j\rbrack
$$

$V_1,\dots,V_n$ 을 그래프의 위상 순서로 놓으면 각 c 인수는 관찰 분포로 쓴 다음 곱과 같고, 곱은 $V_i$ 가 $S_j$ 에 드는 모든 $i$ 에 걸친다.

$$
Q\lbrack S_j\rbrack=\prod P(v_i\mid v_1,\dots,v_{i-1})
$$

증명은 측정하지 않은 변수까지 포함한 모형에서 시작한다. 그 모형에서 $P(v)$ 는 각 변수의 조건부확률과 측정하지 않은 변수의 분포의 곱을 측정하지 않은 변수에 대해 적분한 것이다. 측정하지 않은 변수는 한 c 성분 안의 변수에만 영향을 주므로 c 성분마다 따로 적분할 수 있다.

## Tian–Pearl 식별 조건

$X$ 가 변수 하나이고 $X$ 가 속한 c 성분을 $S^X$ 라 하자. $P(v\setminus x\mid\mathrm{do}(x))$ 가 식별 가능한 것은 $X$ 의 자식 가운데 $S^X$ 에 든 것이 없는 것과 동치다[^1]. 이 조건이 성립하면 다음 등식이 성립하고, 합은 $x$ 의 모든 값에, 곱은 $S^X$ 가 아닌 모든 c 성분 $S_j$ 에 걸친다.

$$
P(v\setminus x\mid\mathrm{do}(x))=\Bigl(\sum Q\lbrack S^X\rbrack\Bigr)\prod Q\lbrack S_j\rbrack
$$

개입은 $X$ 의 인수만 지우므로 $S^X$ 가 아닌 c 인수는 그대로 남는다. 측정하지 않은 변수까지 둔 모형에서 $Q\lbrack S^X\rbrack$ 는 $S^X$ 의 각 변수를 부모와 측정하지 않은 변수로 정하는 조건부확률의 곱을 적분한 것이다. $X$ 의 자식이 $S^X$ 밖에 있으면 $x$ 가 들어 있는 인수는 $X$ 자신의 조건부확률뿐이어서, $x$ 에 대해 더하면 그 인수가 $1$ 이 되고, $S^X$ 에서 $X$ 를 뺀 집합의 c 인수가 남는다.

직관 절의 계산이 이 경우이고, $T$ 의 자식 $M$ 이 $\lbrace T,Y\rbrace$ 밖에 있다.

조건이 깨지는 가장 작은 예는 $T\to Y$, $T\leftrightarrow Y$ 다. $T$ 의 자식 $Y$ 가 $T$ 와 같은 c 성분에 들고, do 계산법 문서의 식별 불가능한 예가 이 그래프다.

## 일반 식별 알고리즘

개입 변수가 여럿이거나 결과 변수가 일부일 때도 c 성분 분해를 되풀이해 적용하는 알고리즘이 있다. 그래프를 결과 변수의 조상으로 줄이고, c 성분마다 c 인수를 식별하고, 식별이 막히면 막힌 구조를 반례로 내놓는다[^2]. 이 알고리즘이 실패하는 경우는 정확히 식별 불가능한 경우이고, 실패할 때 내놓는 구조를 hedge 라 한다[^2].

# 활용

- 관찰 연구의 설계. 측정할 변수 집합을 정하고 측정하지 못할 공통 원인을 양방향 간선으로 그리면, 처치의 자식이 처치와 같은 c 성분에 드는지로 효과를 식별할 수 있는지 바로 판정할 수 있다.
- [전이 가능성](transportability.md). 한 모집단의 실험을 다른 모집단으로 옮기는 식을 찾는 알고리즘이 c 인수의 분해를 같은 방식으로 쓴다[^3].
- 매개 분석. 처치와 결과 사이의 중간 변수가 교란 요인과 다른 c 성분에 들면, 직관 절의 앞문 공식처럼 중간 변수를 거쳐 효과를 계산한다.

[^1]: J. Tian, J. Pearl, "A general identification condition for causal effects", *Proceedings of AAAI* (2002).
[^2]: I. Shpitser, J. Pearl, "Identification of joint interventional distributions in recursive semi-Markovian causal models", *Proceedings of AAAI* (2006).
[^3]: E. Bareinboim, J. Pearl, "Transportability of causal effects: completeness results", *Proceedings of AAAI* (2012).

# 연관 문서

## 선수지식

- [do 계산법](do-calculus.md)

## 더 알아보기

아직 연결한 문서가 없다.

#statistics #probability #machine_learning
