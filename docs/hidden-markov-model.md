# 은닉 Markov 모형

# 개요

**은닉 Markov 모형(hidden Markov model)** 은 직접 보이지 않는 상태가 무작위로 바뀌고, 매 시점 그 상태에 따라 무작위 관측이 나오는 확률모형이다. 동전 $A$ 와 $B$ 가운데 하나를 골라 던지고 가끔 다른 동전으로 바꾸는데, 보는 사람은 어느 동전을 던졌는지 모르고 앞면과 뒷면만 본다. 백 번 던진 결과가 나올 확률을 구하려고 동전을 쓴 순서를 하나하나 따지면 $2^{100}$ 가지를 더해야 한다. 은닉 Markov 모형에서는 한 회씩 나아가며 지금 동전이 $A$ 일 때와 $B$ 일 때 지금까지의 결과가 나올 확률 두 값만 넘겨주는 재귀로 이 확률을 구한다.

# 직관

은닉 Markov 모형의 보이지 않는 상태열은 [Markov 연쇄](markov-chains.md)를 이루고, 각 시점의 관측은 그 시점의 상태에만 의존한다. 관측열만 주어졌을 때 그 관측열의 확률, 각 시점의 상태 분포, 가장 그럴듯한 상태열을 묻는다.

세 질문의 답은 모두 시간 축을 따라 표를 채우는 재귀로 나온다. 상태열을 전부 열거하면 항의 수가 길이에 대해 지수로 늘지만, 앞부분이 같은 항을 묶으면 시점마다 상태 수만큼의 값만 들고 가면 된다. 이 재귀가 [동적 계획법](dynamic-programming.md)이다.

동전이 둘 있다. $A$ 는 앞면이 나올 확률이 $0.9$ 이고 $B$ 는 $0.5$ 다. 던지는 사람은 매 회 확률 $0.8$ 로 같은 동전을 다시 쓰고 확률 $0.2$ 로 바꾸며, 처음에는 둘 중 하나를 반반으로 고른다. 관측자는 앞뒤만 보고 어느 동전인지는 보지 못한다. 앞면이 두 번 연속 나올 확률은 얼마인가.

어느 동전을 썼는지 보이면 확률은 곱으로 나온다. $A$ 를 두 번 쓴 경우는 $0.5\times 0.9\times 0.8\times 0.9=0.324$ 이고, 같은 식으로 $A$ 뒤에 $B$ 가 $0.045$ , $B$ 뒤에 $A$ 가 $0.045$ , $B$ 를 두 번 쓴 경우가 $0.1$ 이다. 동전열은 보이지 않으므로 네 경우를 모두 더해 $0.514$ 를 얻는다.

두 번이 아니라 백 번이면 더할 항이 $2^{100}$ 개여서 이 방법으로는 값이 나오지 않는다. 그런데 네 항을 보면 앞의 두 인수 $0.5\times 0.9$ 와 $0.5\times 0.5$ 가 둘째 동전과 무관하게 되풀이된다. 이 공통 인수를 묶어 $0.45$ 와 $0.25$ 를 적어 두고 한 시점만 나아가면, 둘째 회에 $A$ 인 경우가 $(0.45\times 0.8+0.25\times 0.2)\times 0.9=0.369$ 이고 $B$ 인 경우가 $(0.45\times 0.2+0.25\times 0.8)\times 0.5=0.145$ 다. 두 값을 더하면 $0.514$ 로 같다.

묶고 나면 한 시점을 나아갈 때 하는 일은 동전 두 개에 대한 값 두 개를 다음 두 개로 바꾸는 것뿐이다. 백 번을 던져도 값 두 개를 백 번 갱신하면 되므로 길이에 비례하는 계산으로 끝난다. 시점 $t$ 까지의 관측과 그 시점의 상태를 함께 담은 이 값을 전향 변수라 하고, 갱신 절차를 전향 알고리즘(forward algorithm)이라 한다.

# 정의

## 모형

은닉 Markov 모형은 상태열 $s\_{1:T}$ 와 관측열 $o\_{1:T}$ 의 결합분포가 다음 꼴인 확률모형이다.

$$
P(s\_{1:T},o\_{1:T})=\pi\_{s\_1}b\_{s\_1}(o\_1)\prod\_{t=2}^{T}a\_{s\_{t-1}s\_t}b\_{s\_t}(o\_t)
$$

$s\_t$ 는 유한집합 $S$ 의 원소이고 $o\_t$ 는 관측 공간의 원소다. $\pi\_i=P(s\_1=i)$ 는 **초기분포(initial distribution)**, $a\_{ij}=P(s\_{t+1}=j\mid s\_t=i)$ 는 **전이확률(transition probability)**, $b\_i$ 는 상태 $i$ 에서의 **방출분포(emission distribution)** 다. 전이확률은 $t$ 에 의존하지 않는다. 상태 수를 $N=\lvert S\rvert$ 로 쓴다.

직관 절의 동전에서는 $S=\lbrace A,B\rbrace$, 관측 공간은 $\lbrace H,T\rbrace$ 이고 $H$ 가 앞면이다. 매개변수는 다음과 같다.

$$
\begin{aligned}
\pi&=(0.5,\thinspace 0.5),\qquad (a\_{ij})=\begin{pmatrix}0.8&0.2\cr 0.2&0.8\end{pmatrix}\cr
b\_A(H)&=0.9,\qquad b\_B(H)=0.5
\end{aligned}
$$

상태열 $(A,A)$ 와 관측열 $(H,H)$ 의 결합확률은 다음과 같다.

$$
\pi\_A b\_A(H)a\_{AA}b\_A(H)=0.5\times 0.9\times 0.8\times 0.9=0.324
$$

## 전향 변수와 후향 변수

**전향 변수(forward variable)** $\alpha\_t$ 와 **후향 변수(backward variable)** $\beta\_t$ 는 다음 확률이다.

$$
\begin{aligned}
\alpha\_t(i)&=P(o\_{1:t},s\_t=i)\cr
\beta\_t(i)&=P(o\_{t+1:T}\mid s\_t=i)
\end{aligned}
$$

$\beta\_T(i)=1$ 로 둔다. 동전에서 관측열이 $(H,H)$ 이면 $\alpha\_1(A)=0.45$, $\alpha\_1(B)=0.25$ 이고, 직관 절의 계산대로 $\alpha\_2(A)=0.369$, $\alpha\_2(B)=0.145$ 다. 후향 변수는 $\beta\_2(A)=\beta\_2(B)=1$ 이고, $\beta\_1(A)=0.8\times 0.9+0.2\times 0.5=0.82$, $\beta\_1(B)=0.2\times 0.9+0.8\times 0.5=0.58$ 이다. $\beta\_1(A)$ 는 첫 동전이 $A$ 일 때 둘째 결과가 앞면일 확률이다.

## 세 가지 문제

- **평가(evaluation)**. 매개변수 $(\pi,a,b)$ 가 주어졌을 때 $P(o\_{1:T})$ 를 구한다. 동전에서 $P(H,H)=0.514$ 다.
- **복호(decoding)**. $P(s\_{1:T}\mid o\_{1:T})$ 를 최대로 하는 상태열 $\mathop{\mathrm{argmax}}\_{s\_{1:T}}P(s\_{1:T}\mid o\_{1:T})$ 를 구한다. 동전에서 관측열 $(H,H)$ 와의 결합확률은 $(A,A)$ 가 $0.324$ 로 가장 크므로 복호 결과는 $(A,A)$ 다.
- **학습(learning)**. 관측열만 보고 $(\pi,a,b)$ 를 추정한다.

# 성질

## 조건부 독립

모형의 결합분포는 다음 조건부 독립 가정 둘과 동치다.

$$
\begin{aligned}
P(s\_t\mid s\_{1:t-1})&=P(s\_t\mid s\_{t-1})\cr
P(o\_t\mid s\_{1:T},o\_{1:t-1})&=P(o\_t\mid s\_t)
\end{aligned}
$$

앞 식은 상태열이 Markov 연쇄라는 뜻이고, 뒤 식은 관측이 같은 시점의 상태에만 의존한다는 뜻이다. 관측열 자체는 Markov 연쇄가 아니다.

전향 변수와 후향 변수의 곱은 $\alpha\_t(i)\beta\_t(i)=P(o\_{1:T},s\_t=i)$ 다. 관측열을 $t$ 에서 앞뒤로 나눠 곱셈 규칙을 쓴다.

$$
\begin{aligned}
P(o\_{1:T},s\_t=i)&=P(o\_{1:t},s\_t=i)\cr
&\quad\cdot P(o\_{t+1:T}\mid o\_{1:t},s\_t=i)
\end{aligned}
$$

두 가정에 따라 $s\_t$ 가 주어지면 $o\_{t+1:T}$ 와 $o\_{1:t}$ 가 독립이므로, 둘째 인자에서 $o\_{1:t}$ 를 지울 수 있고 그것이 $\beta\_t(i)$ 다. 동전에서는 다음과 같이 $P(H,H)$ 가 다시 나온다.

$$
0.45\times 0.82+0.25\times 0.58=0.369+0.145=0.514
$$

## 전향 알고리즘

$\alpha\_t$ 는 다음 재귀를 따르고, $P(o\_{1:T})=\sum\_i\alpha\_T(i)$ 다.

$$
\begin{aligned}
\alpha\_1(i)&=\pi\_i b\_i(o\_1)\cr
\alpha\_{t+1}(j)&=b\_j(o\_{t+1})\sum\_{i\in S}\alpha\_t(i)a\_{ij}
\end{aligned}
$$

증명의 요지는 $\alpha\_{t+1}(j)$ 를 $s\_t$ 에 대해 쪼개는 것이다. $P(o\_{1:t+1},s\_t=i,s\_{t+1}=j)$ 에서 $o\_{t+1}$ 은 $s\_{t+1}=j$ 에만, $s\_{t+1}=j$ 는 $s\_t=i$ 에만 의존하므로 이 값이 $\alpha\_t(i)a\_{ij}b\_j(o\_{t+1})$ 로 갈라지고, $i$ 에 대해 더하면 재귀식이 된다.

한 시점을 나아가는 데 곱셈이 $N^2$ 번 들어가므로 전체 비용은 $O(N^2T)$ 다. 상태열을 열거하는 방법의 $O(TN^T)$ 와 비교된다.

## 후향 알고리즘과 사후 주변분포

$\beta\_t$ 는 시간을 거꾸로 가는 같은 꼴의 재귀를 따른다.

$$
\beta\_t(i)=\sum\_{j\in S}a\_{ij}b\_j(o\_{t+1})\beta\_{t+1}(j)
$$

$s\_{t+1}=j$ 로 쪼개면, $s\_t=i$ 에서 $j$ 로 갈 확률 $a\_{ij}$, $j$ 에서 $o\_{t+1}$ 이 나올 확률 $b\_j(o\_{t+1})$, $j$ 에서 나머지 관측이 나올 확률 $\beta\_{t+1}(j)$ 의 곱이 된다. 정의 절의 $\beta\_1(A)=0.8\times 0.9\times 1+0.2\times 0.5\times 1$ 이 이 식이다.

두 변수를 함께 쓰면 시점 $t$ 의 상태에 대한 사후분포가 나온다.

$$
\gamma\_t(i)=P(s\_t=i\mid o\_{1:T})=\frac{\alpha\_t(i)\beta\_t(i)}{\sum\_{j\in S}\alpha\_t(j)\beta\_t(j)}
$$

분모는 앞 절의 등식으로 $P(o\_{1:T})$ 이고, 분자를 그것으로 나눈 것이 조건부 확률의 정의다. $\gamma\_t$ 는 관측열 전체를 조건으로 준 분포이고, $\alpha\_t$ 만 정규화한 것은 $t$ 까지의 관측만 조건으로 준 분포다. 앞을 평활(smoothing), 뒤를 여과(filtering)라 한다.

동전에서 관측이 $(H,H)$ 이면 첫 동전이 $A$ 였을 사후확률은 $\gamma\_1(A)=0.369/0.514\approx 0.718$ 이다. 첫 관측만 본 여과 확률은 $0.45/0.70\approx 0.643$ 이고, 둘째 앞면을 보고 나서 $A$ 쪽으로 더 기운다.

## Viterbi 알고리즘

Viterbi 알고리즘(Viterbi algorithm)은 전향 재귀의 합을 최댓값으로 바꾼 재귀다. 이 재귀로 최대 사후 상태열이 나온다. 다음 양을 정의한다.

$$
\delta\_t(i)=\max\_{s\_{1:t-1}}P(s\_{1:t-1},s\_t=i,o\_{1:t})
$$

그러면 다음이 성립한다.

$$
\begin{aligned}
\delta\_1(i)&=\pi\_i b\_i(o\_1)\cr
\delta\_{t+1}(j)&=b\_j(o\_{t+1})\max\_{i\in S}\delta\_t(i)a\_{ij}
\end{aligned}
$$

동전에서 $\delta\_1=(0.45,\thinspace 0.25)$ 이다.

$$
\begin{aligned}
\delta\_2(A)&=0.9\times\max(0.45\times 0.8,\thinspace 0.25\times 0.2)=0.324\cr
\delta\_2(B)&=0.5\times\max(0.45\times 0.2,\thinspace 0.25\times 0.8)=0.1
\end{aligned}
$$

$\delta\_2(A)$ 의 최댓값은 앞 상태 $A$ 에서 왔고, $\delta\_2(B)$ 의 최댓값은 앞 상태 $B$ 에서 왔다. 큰 쪽 $0.324$ 에서 거꾸로 따라가면 $(A,A)$ 이다.

증명의 요지는 최적성 원리(principle of optimality)다. $s\_{t+1}=j$ 로 끝나는 최적 앞부분에서 $s\_t=i$ 라면, 그 앞부분의 $t$ 까지는 $s\_t=i$ 로 끝나는 최적 앞부분이어야 한다. 아니라면 그 부분만 바꿔 더 큰 값을 얻는다. 최댓값을 준 $i$ 를 시점마다 기록해 두고 $\delta\_T$ 의 최대점에서 거꾸로 따라가면 상태열이 복원된다.

$\gamma\_t$ 를 시점마다 최대로 하는 상태를 모은 열은 Viterbi 열과 다를 수 있다. 전이확률이 $0$ 인 자리를 지나는 열이 그렇게 나오기도 한다.

## 격자 위의 최장경로

시점과 상태를 정점으로, 전이를 간선으로 놓으면 복호는 비순환 유향 그래프의 최장경로 문제다. 간선 $(t,i)\to(t+1,j)$ 에 가중치 $\log a\_{ij}+\log b\_j(o\_{t+1})$ 을 주면 경로의 가중치 합이 결합확률의 로그이고, Viterbi 재귀는 이 그래프를 시점 순으로 훑는 [최단경로](shortest-paths.md) 계산과 같다.

```mermaid
flowchart LR
  A1["t=1, A"] --> A2["t=2, A"] --> A3["t=3, A"]
  A1 --> B2["t=2, B"] --> B3["t=3, B"]
  B1["t=1, B"] --> A2
  B1 --> B2
  A2 --> B3
  B2 --> A3
```

## 수치 안정성

$\alpha\_t(i)$ 는 확률의 곱이라 $t$ 가 커지면 지수로 작아지고 부동소수점에서 $0$ 이 된다. 시점마다 $\sum\_i\alpha\_t(i)$ 로 나누어 정규화하고 그 인수들의 로그를 따로 더하면 $\log P(o\_{1:T})$ 가 나온다. Viterbi 쪽은 로그를 취하면 곱이 합이 되어 덧셈과 최댓값만 남는다.

## Baum–Welch 알고리즘

Baum–Welch 알고리즘(Baum–Welch algorithm)은 기대 빈도를 세고 다시 정규화하는 반복으로 학습 문제를 푼다. $\gamma\_t(i)$ 와 다음 전이의 사후확률을

$$
\xi\_t(i,j)=P(s\_t=i,s\_{t+1}=j\mid o\_{1:T})
$$

전향 후향 변수로 계산한다. 시점 $t$ 까지는 $\alpha\_t(i)$, 한 걸음은 $a\_{ij}b\_j(o\_{t+1})$, 그 뒤는 $\beta\_{t+1}(j)$ 가 맡으므로 다음과 같다.

$$
\xi\_t(i,j)=\frac{\alpha\_t(i)a\_{ij}b\_j(o\_{t+1})\beta\_{t+1}(j)}{P(o\_{1:T})}
$$

동전에서 $\xi\_1(A,A)$ 는 다음과 같다.

$$
\begin{aligned}
\xi\_1(A,A)&=0.45\times 0.8\times 0.9\times 1/0.514\cr
&\approx 0.630
\end{aligned}
$$

그런 다음 기대 빈도의 비로 갱신한다.

$$
\begin{aligned}
\hat a\_{ij}&=\frac{\sum\_{t=1}^{T-1}\xi\_t(i,j)}{\sum\_{t=1}^{T-1}\gamma\_t(i)}\cr
\hat b\_i(k)&=\frac{\sum\_{t:\thinspace o\_t=k}\gamma\_t(i)}{\sum\_{t=1}^{T}\gamma\_t(i)}\cr
\hat\pi\_i&=\gamma\_1(i)
\end{aligned}
$$

$\hat a\_{ij}$ 의 분자는 $i$ 에서 $j$ 로 옮긴 횟수의 기댓값이고 분모는 $i$ 에서 떠난 횟수의 기댓값이다. $\hat b\_i(k)$ 는 $i$ 에 있던 시점 가운데 $k$ 가 관측된 비율의 기댓값이다.

이 갱신은 [기댓값 최대화 알고리즘](em-algorithm.md)을 은닉 Markov 모형에 적용한 것이고, 한 번 돌 때마다 $P(o\_{1:T})$ 가 줄지 않는다. 수렴하는 곳은 우도의 정류점이며 전역 최대점이라는 보장은 없다[^1].

## 상태 라벨의 치환

상태에 붙인 이름을 치환하고 $\pi$, $(a\_{ij})$, $b$ 의 첨자를 같이 바꾸면 관측열의 분포가 변하지 않는다. 따라서 관측열의 분포만으로는 상태 이름의 치환만큼 다른 매개변수들을 구별할 수 없다. 동전에서 $A$ 와 $B$ 의 이름을 맞바꾼 모형은 같은 관측 확률을 준다.

# 활용

- 전이와 관측이 선형이고 잡음이 Gauss 인 연속 상태공간에서는 전향 재귀의 합이 적분이 되고, 그 결과가 [Kalman 필터](kalman-filter.md)의 예측 갱신 공식이다. $\gamma\_t$ 에 해당하는 평활 분포도 후향 재귀로 같은 꼴을 얻는다.
- 복호는 [동적 계획법](dynamic-programming.md)의 표준 예다. 시간과 상태의 격자가 비순환 유향 그래프이고 부분 문제가 "시점 $t$ 에 상태 $i$ 로 끝나는 최적 앞부분" 이다.
- 상태가 보이지 않는 제어 문제에서 $\gamma\_t$ 는 믿음 상태(belief state)로 쓰인다. [Markov 결정 과정](markov-decision-process.md)의 정책을 상태 대신 이 분포 위에서 정의한다.
- $\gamma\_t$ 와 $\xi\_t$ 는 [Bayes 추론](bayesian-inference.md)의 사후분포를 정확히 계산한 것이다. 상태 공간이 유한하고 그래프가 사슬이라 근사가 필요하지 않다.
- 음성 신호의 음소 분절, 품사 태깅, 유전체 서열의 영역 구분이 관측열에서 숨은 분절을 읽는 같은 문제로 쓰인다.

[^1]: L. R. Rabiner, "A tutorial on hidden Markov models and selected applications in speech recognition", Proceedings of the IEEE 77 (1989), 257–286.

# 연관 문서

## 선수지식

- [Markov 연쇄](markov-chains.md)
- [동적 계획법](dynamic-programming.md)

## 더 알아보기

- [부분관측 Markov 결정 과정](partially-observable-mdp.md)
- [조건부 무작위장](conditional-random-fields.md)

#probability #statistics #computation #machine_learning
