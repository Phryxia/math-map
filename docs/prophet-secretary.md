# 예언자 비서 문제

# 개요

**예언자 비서 문제(prophet secretary problem)** 는 분포를 아는 값들이 고르게 무작위인 순서로 하나씩 올 때, 그 자리에서 받을지 정하는 사람이 모든 값을 미리 아는 사람에 비해 얼마나 얻는지를 묻는 문제다. [예언자 부등식](prophet-inequality.md)의 중고차 예에서 확실한 제안 $1$ 이 먼저 오면 기다릴 이유가 없어 기댓값이 $1$ 에 그치지만, 확률 $1/10$ 로 $10$ 인 제안이 먼저 오면 그것을 보고 정할 수 있다. 예언자 비서 문제는 도착 순서가 무작위이면 문턱 하나를 잘 잡는 규칙만으로 미리 아는 사람의 기댓값의 $1-1/e\approx 0.632$ 배 이상을 얻는다고 보장한다.

# 직관

중고차를 사려는 사람이 둘이다. 한 사람은 확실히 $1$ 을 제안하고, 다른 사람은 확률 $1/10$ 로 $10$, 나머지 경우 $0$ 을 제안한다. 두 제안을 다 본 뒤 큰 것을 고르는 예언자의 기댓값은 $0.9\times 1+0.1\times 10=1.9$ 다.

확실한 제안이 먼저 오면, 받으면 $1$ 이고 거절하고 다음을 기다리면 $0.1\times 10=1$ 이다. 어느 쪽이든 기댓값은 $1$ 이다. 불확실한 제안이 먼저 오면 그 값을 보고 정한다. $10$ 이면 받고, $0$ 이면 거절하고 다음의 $1$ 을 받는다. 이 순서의 기댓값은 $0.1\times 10+0.9\times 1=1.9$ 로 예언자와 같다.

두 순서가 각각 확률 $1/2$ 이면 기댓값은 $(1+1.9)/2=1.45$ 이고, 예언자의 $1.9$ 의 약 $0.76$ 배다. 순서가 정해져 있을 때 이 예의 비율은 $1/1.9\approx 0.53$ 이었다. 불리한 순서가 확률 $1/2$ 로만 오기 때문에 비율이 올라간다.

$10$ 과 $1/10$ 을 $1/\varepsilon$ 과 $\varepsilon$ 으로 바꾼다. 예언자의 기댓값은 $(1-\varepsilon)\cdot 1+\varepsilon\cdot(1/\varepsilon)=2-\varepsilon$ 이다. 확실한 제안이 먼저 오면 여전히 $1$ 이고, 불확실한 제안이 먼저 오면 예언자와 같은 $2-\varepsilon$ 이다. 그래서 무작위 순서의 기댓값은 $(3-\varepsilon)/2$ 이고, $\varepsilon$ 을 줄이면 예언자의 기댓값은 $2$ 에, 무작위 순서의 기댓값은 $1.5$ 에 가까워진다. 이 예의 비율은 $3/4$ 로 가고, 순서가 정해진 경우의 $1/2$ 보다 크다.

# 정의

$X_1,\dots,X_n$ 은 서로 독립인 음이 아닌 확률변수이고 각각의 분포는 알려져 있다. 순열 $\sigma$ 는 $\lbrace 1,\dots,n\rbrace$ 의 순열 가운데 고르게 뽑히고 $X_1,\dots,X_n$ 과 독립이다. 시각 $t$ 에 $\sigma(t)$ 번째 값이 도착하고, 관측자는 그 값 $X_{\sigma(t)}$ 와 함께 어느 분포에서 온 값인지 $\sigma(t)$ 를 본다. 직관 절은 $n=2$ 다.

정지시간 $\tau$ 는 시각 $t$ 까지 본 것만으로 멈출지 정하고, 멈추면 $X_{\sigma(\tau)}$ 를 받는다. 모든 독립 분포에 대해 다음을 만족하는 가장 큰 $\alpha$ 를 예언자 비서 문제의 경쟁비라 한다.

$$
\sup_\tau\thinspace\mathbb E\lbrack X_{\sigma(\tau)}\rbrack\ge\alpha\thinspace\mathbb E\lbrack\max_iX_i\rbrack
$$

직관 절의 예에서 좌변은 $1.45$, 우변의 기댓값은 $1.9$ 다.

무작위 순서는 도착 시각으로 바꿔 적을 수 있다. $U_1,\dots,U_n$ 을 $\lbrack 0,1\rbrack$ 위의 서로 독립인 균등분포 확률변수로 두고 $X_i$ 가 시각 $U_i$ 에 도착한다고 하면, 도착 순서는 고르게 무작위인 순열이다.

# 성질

## 문턱 하나의 보장

$M=\max_iX_i$ 의 분포가 연속이고 $\Pr(M\lt T)=1/e$ 인 $T$ 를 문턱으로 둔다. 처음 $T$ 이상인 값이 도착한 시각을 $\tau_T$ 라 하면 다음이 성립한다[^1].

$$
\mathbb E\lbrack X_{\sigma(\tau_T)}\rbrack\ge\Bigl(1-\frac1e\Bigr)\mathbb E\lbrack M\rbrack
$$

$q_j=\Pr(X_j\lt T)$ 로 두면 값들이 독립이므로 $\Pr(M\lt T)=\prod_jq_j=1/e$ 다. 받는 값을 두 몫으로 나눈다. 규칙은 $T$ 이상인 값이 하나라도 있으면 멈추므로 확률 $1-1/e$ 로 멈추고, 멈추면 적어도 $T$ 를 받는다. 그래서 첫째 몫은 $T(1-1/e)$ 이다. 둘째 몫은 $X_i$ 에서 멈출 때 $T$ 위로 더 받는 $(X_i-T)^+$ 다. $X_i$ 에서 멈추려면 $X_i\ge T$ 이고 $X_i$ 보다 먼저 온 값이 모두 $T$ 미만이어야 한다. 이 두 사건은 서로 독립이므로 다음이 성립한다.

$$
\begin{aligned}
\mathbb E\lbrack X_{\sigma(\tau_T)}\rbrack
&=T\Bigl(1-\frac1e\Bigr)\cr
&\quad+\sum_i\mathbb E\lbrack(X_i-T)^+\rbrack\thinspace P_i
\end{aligned}
$$

여기서 $P_i$ 는 $X_i$ 보다 먼저 온 값이 모두 $T$ 미만일 확률이다.

$P_i$ 를 아래에서 누른다. $X_i$ 가 시각 $u$ 에 오면, 다른 $X_j$ 가 그보다 먼저 와서 $T$ 이상일 확률은 먼저 올 확률 $u$ 와 $T$ 이상일 확률 $1-q_j$ 의 곱 $u(1-q_j)$ 다. 함수 $u\mapsto q^u$ 는 볼록이므로 $\lbrack0,1\rbrack$ 에서 두 끝점 $(0,1)$, $(1,q)$ 를 잇는 선분 $1-u(1-q)$ 아래에 있다. 또 $q_i\le 1$ 이므로 곱에 $q_i^u$ 를 더 곱해도 커지지 않는다.

$$
\begin{aligned}
P_i
&=\int_0^1\prod_{j\ne i}\bigl(1-u(1-q_j)\bigr)\thinspace du\cr
&\ge\int_0^1\prod_{j\ne i}q_j^u\thinspace du\cr
&\ge\int_0^1\Bigl(\prod_jq_j\Bigr)^u du\cr
&=\int_0^1e^{-u}du=1-\frac1e
\end{aligned}
$$

이것을 넣으면 받는 값의 기댓값은 $(1-1/e)\bigl(T+\sum_i\mathbb E\lbrack(X_i-T)^+\rbrack\bigr)$ 이상이다. $M$ 이 $T$ 를 넘는 만큼은 어느 한 $X_i$ 가 $T$ 를 넘는 만큼이므로 $M\le T+\sum_i(X_i-T)^+$ 이고, 기댓값을 취하면 결론이 나온다.

## 시간에 따라 내려가는 문턱

H. Esfandiari, M. T. Hajiaghayi, V. Liaghat, M. Monemizadeh 는 처음으로 이 문제에 $1-1/e$ 의 보장을 주었다[^2]. 그들의 규칙은 $i$ 번째로 오는 값에 문턱 $T_i$ 를 따로 두고 $T_1\ge T_2\ge\dots\ge T_n$ 으로 내려간다. 남은 시간이 짧을수록 기다려서 얻을 것이 적으므로 문턱을 낮춘다.

## 1−1/e 를 넘는 보장과 상한

Y. Azar, A. Chiplunkar, H. Kaplan 은 $1-1/e$ 보다 조금 큰 상수의 보장을 주었고[^3], J. Correa, R. Saona, B. Ziliotto 는 도착 시각에 따라 문턱을 바꾸는 규칙으로 약 $0.669$ 를 얻었다[^4].

분포가 모두 같으면 도착 순서는 아무것도 바꾸지 않는다. 그래서 같은 분포의 예언자 문제에서 어떤 규칙도 넘지 못하는 비율은 예언자 비서 문제에서도 넘지 못한다. 같은 분포 경우의 경쟁비는 $n\to\infty$ 에서 약 $0.745$ 이므로[^5], 예언자 비서 문제의 경쟁비는 $1-1/e$ 이상 $0.745$ 이하다.

## 순서를 고르는 경우

관측자가 도착 순서를 직접 고를 수 있으면 무작위 순서를 흉내 낼 수 있으므로, 경쟁비는 예언자 비서 문제의 경쟁비 이상이다. 직관 절에서 불확실한 제안을 먼저 보면 $1.9$ 로 예언자와 같다.

# 활용

- 무작위로 오는 구매자에게 가격 게시. 구매자가 차례로 와서 게시된 가격에 살지 정하고, 구매자의 가치 분포는 알지만 오는 순서는 무작위인 시장에서 판매자가 얻는 수입이나 사회적 후생을 예언자와 비교한다.
- 온라인 자원 배분. 광고 지면이나 좌석 요청이 무작위 순서로 오고 요청마다 가치의 분포를 알 때, 문턱 하나로 수락을 정하는 규칙의 기준이 된다.
- 여러 개를 고르는 문제. 원소를 $k$ 개까지 고르거나 고른 원소들이 [Matroid](matroids.md)의 독립집합이어야 하는 경우에도, 무작위 순서에서 같은 방식의 문턱 분석이 $1-1/e$ 를 준다[^1].

[^1]: S. Ehsani, M. T. Hajiaghayi, T. Kesselheim, S. Singla, "Prophet secretary for combinatorial auctions and matroids", *Proceedings of the 29th ACM-SIAM Symposium on Discrete Algorithms* (2018).

[^2]: H. Esfandiari, M. T. Hajiaghayi, V. Liaghat, M. Monemizadeh, "Prophet secretary", *SIAM Journal on Discrete Mathematics* 31 (2017), 1685–1701.

[^3]: Y. Azar, A. Chiplunkar, H. Kaplan, "Prophet secretary: surpassing the 1−1/e barrier", *Proceedings of the 2018 ACM Conference on Economics and Computation* (2018).

[^4]: J. Correa, R. Saona, B. Ziliotto, "Prophet secretary through blind strategies", *Mathematical Programming* 190 (2021).

[^5]: J. Correa, P. Foncea, R. Hoeksma, T. Oosterwijk, T. Vredeveld, "Posted price mechanisms for a random stream of customers", *Proceedings of the 2017 ACM Conference on Economics and Computation* (2017), 169–186.

# 연관 문서

## 선수지식

- [예언자 부등식](prophet-inequality.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #optimization #algorithms
