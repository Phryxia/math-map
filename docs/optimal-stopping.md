# 최적 정지

# 개요

**최적 정지(optimal stopping)** 는 값을 하나씩 관측하면서 언제 멈출지 정하는 문제다. 지원자 $n$ 명을 한 명씩 면접하며 그 자리에서 채용 여부를 정하고 거절한 사람을 다시 부를 수 없을 때, 너무 일찍 뽑으면 더 나은 사람을 놓치고 너무 늦게 뽑으면 최고인 사람이 이미 지나갔을 수 있다. 최적 정지는 지금까지 본 것만으로 정하는 규칙 가운데 기대 보상이 가장 큰 것을 찾고, 이 예에서는 처음 약 $n/e$ 명을 거절한 뒤 그때까지 최고인 사람을 뽑는 규칙이 나온다.

# 직관

지원자 $n$ 명을 한 명씩 면접한다. 한 사람을 보면 지금까지 본 사람들 사이의 순위는 알 수 있지만 남은 사람과는 견줄 수 없고, 채용하면 면접이 끝나며 거절한 사람은 다시 부를 수 없다. 전부 본 뒤에 고르는 것은 규칙이 아니고, 첫 사람을 뽑으면 그가 전체 최고일 확률이 $1/n$ 이다. 순위의 배열이 모두 같은 확률로 나오므로, $k$ 번째 사람이 지금까지 본 $k$ 명 가운데 최고일 때 그가 전체 최고일 확률은 전체 1위가 앞 $k$ 명 안에 있을 확률과 같은 $k/n$ 이다.

$k$ 가 작으면 이 확률이 작으므로 뽑지 않고 $k$ 가 크면 남은 사람이 적으므로 뽑으니, 규칙은 문턱 $r$ 하나로 적힌다. 처음 $r-1$ 명은 무조건 거절하고, 그 뒤로 지금까지 최고인 사람이 나오면 그 자리에서 뽑는다.

이 규칙이 성공하려면 전체 1위가 어떤 $k\ge r$ 번째에 있어야 하고, 그 앞에서 다른 사람을 뽑지 말아야 한다. 앞 $k-1$ 명 가운데 1위가 처음 $r-1$ 명 안에 있으면, $r$ 번째부터 $k-1$ 번째까지는 지금까지 최고인 사람이 나오지 않으므로 이 조건이 맞는다. 전체 1위가 $k$ 번째에 있을 확률은 $1/n$ 이고, 앞 $k-1$ 명 가운데 1위가 처음 $r-1$ 명 안에 있을 확률은 $(r-1)/(k-1)$ 이다. 그래서 $r\ge 2$ 일 때 성공 확률은 다음과 같다.

$$
\begin{aligned}
p(r)&=\sum_{k=r}^{n}\frac{1}{n}\cdot\frac{r-1}{k-1}\cr
&=\frac{r-1}{n}\sum_{k=r}^{n}\frac{1}{k-1}
\end{aligned}
$$

$r-1=xn$ 으로 두고 $n$ 을 키우면 합 $\sum 1/(k-1)$ 이 $\ln(n/(r-1))=-\ln x$ 에 가까워지므로 성공 확률이 $-x\ln x$ 로 간다. 이것을 $x$ 로 미분한 $-\ln x-1$ 이 $0$ 인 점은 $x=1/e$ 이고, 그때 값은 $1/e$ 다. 그래서 전체의 37% 를 그냥 보낸 뒤 처음 나오는 최고를 뽑으면 확률 약 $0.368$ 로 1위를 잡는다.

$n=10$ 이면 $p(3)\approx 0.366$, $p(4)\approx 0.399$, $p(5)\approx 0.398$ 이므로 처음 $3$ 명을 거절하는 $r=4$ 가 가장 좋다.

멈추면 그 순간의 값을 받고 관측은 끝나며, 지나간 값으로 돌아갈 수 없다.

# 정의

보상열 $(Y_n)\_{n\ge 0}$ 과 [martingale](martingales.md) 문서의 여과(filtration) $(\mathcal F_n)$ 이 주어지고 $Y_n$ 은 $\mathcal F_n$ [가측](measurable-functions.md)이라 하자. [확률변수](random-variables.md) $\tau$ 가 모든 $n$ 에 대해 $\lbrace\tau=n\rbrace\in\mathcal F_n$ 을 만족하면 **정지시간(stopping time)** 이다. 최적 정지 문제는 다음 값을 주는 정지시간을 찾는 문제다.

$$
V=\sup_{\tau\le N}\mathbb E\lbrack Y_\tau\rbrack
$$

$N=1$ 이고 $Y_0=1$, $Y_1$ 이 $0$ 과 $3$ 을 확률 $1/2$ 씩 취하는 예를 쓴다. 정지시간은 $\tau=0$ 과 $\tau=1$ 둘이고 기대 보상은 각각 $1$ 과 $1.5$ 이므로 $V=1.5$ 다.

## Snell 포락

시계 $N$ 이 유한할 때 다음 역방향 귀납으로 정의한 과정 $(V_n)$ 을 $(Y_n)$ 의 **Snell 포락(Snell envelope)** 이라 한다[^2].

$$
\begin{aligned}
V_N&=Y_N\cr
V_n&=\max\lbrace Y_n,\thinspace\mathbb E\lbrack V_{n+1}\mid\mathcal F_n\rbrack\rbrace
\end{aligned}
$$

$V_n$ 은 시각 $n$ 까지 멈추지 않았을 때 앞으로 얻을 수 있는 최대 기대 보상이다. 두 항 가운데 앞의 것은 지금 멈추는 가치, 뒤의 것은 한 단계 더 기다리는 가치다. 앞의 예에서 $V_1=Y_1$ 이고, 기다리는 가치는 $\mathbb E\lbrack Y_1\rbrack=(0+3)/2=1.5$ 이므로 $V_0=\max\lbrace 1,\thinspace 1.5\rbrace=1.5$ 다.

## 최적 규칙

$$
\tau^\ast=\min\lbrace n\ge 0:\thinspace Y_n=V_n\rbrace
$$

지금 멈추는 가치가 기다리는 가치보다 작지 않은 첫 시각에 멈춘다. 앞의 예에서 $Y_0=1\lt V_0$ 이므로 기다리고, $\tau^\ast=1$ 이다.

# 성질

## Snell 포락의 특징

$(V_n)$ 은 $(Y_n)$ 을 지배하는 supermartingale 가운데 가장 작다. 정의에서 $V_n\ge Y_n$ 이고 $V_n\ge\mathbb E\lbrack V_{n+1}\mid\mathcal F_n\rbrack$ 이므로 supermartingale 이다. $(W_n)$ 이 $(Y_n)$ 을 지배하는 supermartingale 이면 $W_N\ge Y_N=V_N$ 에서 시작해 역방향 귀납으로 $W_n\ge V_n$ 이 따라온다. $W_{n+1}\ge V_{n+1}$ 이라 하면 supermartingale 성질에서 다음이 나온다.

$$
\begin{aligned}
W_n&\ge\mathbb E\lbrack W_{n+1}\mid\mathcal F_n\rbrack\cr
&\ge\mathbb E\lbrack V_{n+1}\mid\mathcal F_n\rbrack
\end{aligned}
$$

또 $W_n\ge Y_n$ 이므로 $W_n$ 은 두 항의 최댓값 $V_n$ 이상이다.

## 최적성

$\mathbb E\lbrack V_0\rbrack=V$ 이고 $\tau^\ast$ 가 최댓값을 준다.

증명의 요지는 다음과 같다. $n\lt\tau^\ast$ 에서는 $V_n\gt Y_n$ 이므로 $V_n=\mathbb E\lbrack V_{n+1}\mid\mathcal F_n\rbrack$ 이고, 따라서 멈춘 과정 $(V_{n\wedge\tau^\ast})$ 은 martingale 이다. 유계인 정지시간에 대한 선택적 정지 정리와 $\tau^\ast$ 의 정의 $Y_{\tau^\ast}=V_{\tau^\ast}$ 에서 다음이 나온다.

$$
\begin{aligned}
\mathbb E\lbrack V_0\rbrack&=\mathbb E\lbrack V_{\tau^\ast}\rbrack\cr
&=\mathbb E\lbrack Y_{\tau^\ast}\rbrack
\end{aligned}
$$

반대로 임의의 정지시간 $\tau\le N$ 에 대해 $(V_{n\wedge\tau})$ 는 supermartingale 이다. 첫 부등식은 $V\ge Y$ 이고 둘째 부등식은 supermartingale 의 기댓값이 줄어든다는 것이다.

$$
\begin{aligned}
\mathbb E\lbrack Y_\tau\rbrack&\le\mathbb E\lbrack V_\tau\rbrack\cr
&\le\mathbb E\lbrack V_0\rbrack
\end{aligned}
$$

그래서 어떤 정지시간도 $\mathbb E\lbrack V_0\rbrack$ 을 넘지 못하고 $\tau^\ast$ 가 이 값을 얻는다.

## 단조 문제와 한 단계 예측

$A_n=\lbrace Y_n\ge\mathbb E\lbrack Y_{n+1}\mid\mathcal F_n\rbrack\rbrace$ 은 지금 멈추는 것이 한 단계 더 기다렸다 멈추는 것보다 나은 사건이다. 한번 $A_n$ 에 들어가면 그 뒤로도 계속 들어가 있을 때 문제가 **단조**라 한다. 이때 $A_n$ 에 처음 들어가는 시각이 최적이다. 들어간 뒤로는 매 단계에서 기다리는 것이 손해이므로, 그 뒤의 $Y$ 가 기댓값으로 줄어들기만 해서 더 기다릴 까닭이 없다. 그래서 한 단계만 내다본 비교가 전체를 내다본 비교와 같아지고, 역방향 귀납을 풀지 않고 부등식 하나로 규칙이 결정된다.

비서 문제가 이 경우다. $k$ 번째가 지금까지 최고일 때 뽑으면 $k/n$ 을 받는다. 거르고 다음에 나오는 지금까지 최고를 뽑으면 그 사람이 $j$ 번째일 확률이 $k/(j(j-1))$ 이고 그때 받는 값이 $j/n$ 이므로, 기댓값은 다음과 같다.

$$
\begin{aligned}
\sum_{j=k+1}^{n}\frac{k}{j(j-1)}\cdot\frac{j}{n}&=\frac{k}{n}\sum_{j=k+1}^{n}\frac{1}{j-1}\cr
&=\frac kn\sum_{j=k}^{n-1}\frac1j
\end{aligned}
$$

그래서 $\sum_{j=k}^{n-1}1/j\le 1$ 이 되는 첫 $k$ 가 문턱 $r$ 이다. $n=10$ 이면 $k=3$ 에서 합이 약 $1.329$, $k=4$ 에서 약 $0.996$ 이어서 $r=4$ 이고, 직관 절에서 $p(r)$ 을 비교한 결과와 같다.

## 무한 시계

$N=\infty$ 이면 역방향 귀납의 출발점이 없다. $\sup_n\lvert Y_n\rvert$ 이 적분 가능하면 유한 시계의 값 $V^{(N)}$ 이 $N$ 에 대해 증가하며 수렴하고 그 극한이 무한 시계의 값이다. 보상이 $Y_n=\gamma^n g(X_n)$ 꼴이고 $(X_n)$ 이 전이행렬 $P$ 를 갖는 [Markov 연쇄](markov-chains.md)이면 $V_n=\gamma^nv(X_n)$ 으로 상태의 함수가 된다. Snell 포락의 귀납식이 다음 고정점 방정식이 되고, 값 반복이 $v$ 를 계산한다.

$$
v(x)=\max\Bigl\lbrace g(x),\thinspace\gamma\sum_{y}P(x,y)\thinspace v(y)\Bigr\rbrace
$$

# 활용

- 비서 문제(secretary problem). 보상이 뽑은 사람이 1위라는 사건의 지시함수이고, 단조 문제라서 문턱 규칙이 최적이다[^1]. 순위만 관측하는 대신 값을 관측하면 문턱이 시각마다 달라진다.
- [미국형 옵션](american-options.md). 보유자가 만기 전 아무 때나 행사할 수 있는 옵션의 가격이 위험중립 측도 아래의 최적 정지 값이다. Snell 포락이 가격 과정이고 $\tau^\ast$ 가 최적 행사 시각이다.
- 순차적 검정(sequential test). 표본을 하나씩 보며 판정을 내릴지 더 뽑을지 정하는 문제가 정지 규칙의 선택이다. 관측 비용을 보상에서 빼면 최적 정지 문제가 된다.
- 탐색과 제어. [Markov 결정 과정](markov-decision-process.md)에서 행동이 "멈춘다" 와 "계속한다" 둘뿐인 경우다. Bellman 방정식이 Snell 포락의 귀납식과 같은 식이다.

[^1]: T. S. Ferguson, *Who solved the secretary problem?*, Statistical Science **4** (1989), 282–289.

[^2]: A. N. Shiryaev, *Optimal Stopping Rules*, Springer, 1978. 2장이 Snell 포락과 단조 문제를 다룬다.

# 연관 문서

## 선수지식

- [Martingale](martingales.md)
- [Markov 결정 과정](markov-decision-process.md)

## 더 알아보기

- [순차확률비 검정](sequential-probability-ratio-test.md)
- [미국형 옵션](american-options.md)
- [Gittins 지표](gittins-index.md)
- [예언자 부등식](prophet-inequality.md)

#probability #optimization #statistics
