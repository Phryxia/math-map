# Jensen 부등식

# 개요

**Jensen 부등식(Jensen's inequality)** 은 볼록함수를 평균 안쪽에 넣은 값이 바깥쪽에 넣은 값보다 작거나 같다는 부등식이다. 값 $1$ 과 $9$ 가 반반의 확률로 나올 때, 평균을 내고 제곱하면 $25$ 이고 제곱하고 평균을 내면 $41$ 이어서 두 순서의 결과가 다르다. Jensen 부등식은 제곱처럼 볼록한 함수에서는 언제나 뒤쪽이 크다고 정해, 평균과 함수의 순서를 바꿀 때 생기는 차이의 방향을 준다.

# 직관

값이 $1$ 과 $9$ 인 두 경우가 각각 확률 $1/2$ 로 나오는 측정이 있고, 측정값을 제곱해서 쓴다고 하자. 제곱한 값의 평균을 구하는 길이 둘이다. 먼저 평균을 내고 제곱하면 $5^2=25$ 다. 먼저 제곱하고 평균을 내면 $(1+81)/2=41$ 이다. 두 값이 다르고, 뒤쪽이 크다.

$1$ 과 $9$ 를 다른 두 수로 바꾸어도 뒤쪽이 크다. 이유는 제곱함수의 그래프에 있다. 두 점 $(1,1)$ 과 $(9,81)$ 을 선분으로 이으면 그 선분은 그래프보다 위에 있다.

선분의 가운데 점의 높이가 $41$ 이고, 그래프에서 같은 가로 위치의 높이가 $25$ 다. 선분이 그래프 위에 있는 함수가 [볼록성](convexity.md)의 볼록함수이므로, 두 값을 반반으로 섞는 한 이 대소는 뒤집히지 않는다.

값이 셋 이상이거나 연속으로 퍼져 있으면 선분 하나로는 말할 수 없다. 대신 평균 위치에서 그래프에 접선을 긋는다. 볼록함수의 접선은 그래프보다 아래에 있으므로, 모든 값에서 접선의 높이가 함숫값 이하다.

양변의 평균을 내면 접선 쪽은 직선이라 평균이 접점의 높이 그대로이고, 함숫값 쪽은 그보다 크거나 같다. 접점의 높이가 $\varphi(E\lbrack X\rbrack)$ 이고 함숫값의 평균이 $E\lbrack\varphi(X)\rbrack$ 이다.

# 정의

확률공간 $(\Omega,\mathcal F,P)$ 위의 [확률변수](random-variables.md) $X$ 가 적분가능하고, 구간 $I\subseteq\mathbb R$ 이 $P(X\in I)=1$ 을 만족하며, $\varphi:I\to\mathbb R$ 가 볼록함수라고 하자. **Jensen 부등식** 은

$$
\varphi(E\lbrack X\rbrack)\le E\lbrack\varphi(X)\rbrack
$$

이다. 좌변은 평균을 먼저 낸 뒤 $\varphi$ 를 적용한 값이고, 우변은 $\varphi$ 를 먼저 적용한 뒤 평균을 낸 값이다. 우변은 $+\infty$ 일 수 있고, 그때도 부등식은 성립한다. $\varphi$ 가 오목함수이면 부등호의 방향이 반대다.

직관 절의 $X$ 는 $P(X=1)=P(X=9)=1/2$ 이고 $\varphi(x)=x^2$ 이면 부등식은 $25\le 41$ 이다. 같은 $X$ 에 오목함수 $\sqrt x$ 를 쓰면 $\sqrt{E\lbrack X\rbrack}=\sqrt5\approx 2.24$ 이고 $E\lbrack\sqrt X\rbrack=(1+3)/2=2$ 이어서 부등호가 반대로 선다. $\varphi(x)=3x+1$ 처럼 아핀인 함수는 볼록이면서 오목이므로 양변이 $16$ 으로 같다.

# 성질

## 적분 꼴과 유한 꼴

[Lebesgue 적분](lebesgue-integral.md)으로 쓰면 측도 $\mu$ 가 $\mu(\Omega)=1$ 인 측도이고 $f$ 가 적분가능할 때

$$
\varphi\left(\int\_\Omega f\thinspace d\mu\right)\le\int\_\Omega\varphi\circ f\thinspace d\mu
$$

다. 가중치 $\lambda_i\ge 0$, $\sum_i\lambda_i=1$ 에 대해 유한집합 위의 측도 $\mu(\lbrace i\rbrace)=\lambda_i$ 로 특수화하면 유한 꼴

$$
\varphi\left(\sum\_i\lambda_i x_i\right)\le\sum\_i\lambda_i\varphi(x_i)
$$

가 된다. $\lambda=(1/2,1/2)$, $x=(1,9)$, $\varphi(x)=x^2$ 이 직관 절의 계산이다.

## 지지선에 의한 증명

$m=E\lbrack X\rbrack$ 라 하자. 볼록함수는 정의역 내부의 각 점에서 **지지선(supporting line)** 을 갖는다. 곧 모든 $x\in I$ 에 대해

$$
\varphi(x)\ge\varphi(m)+c\thinspace(x-m)
$$

인 상수 $c$ 가 존재한다. 볼록함수에서는 $m$ 을 한 끝으로 하는 할선의 기울기가 다른 끝이 오른쪽으로 갈수록 커지므로, 왼쪽 할선의 기울기는 모두 오른쪽 할선의 기울기 이하다. 그래서 좌미분계수와 우미분계수가 있고 앞의 것이 뒤의 것 이하이며, 그 사이의 $c$ 는 어느 쪽 할선보다도 기울기가 알맞아 위 부등식을 만족한다. $\varphi$ 가 미분가능하면 $c=\varphi'(m)$ 이다.

양변에 $x=X$ 를 넣고 기댓값을 취한다. 우변은 상수와 $X$ 의 일차식이므로 기댓값이 안으로 들어간다.

$$
\begin{aligned}
E\lbrack\varphi(X)\rbrack&\ge\varphi(m)+c\thinspace(E\lbrack X\rbrack-m)\cr
&=\varphi(m)
\end{aligned}
$$

직관 절의 예에서는 $m=5$, $c=10$ 이고 지지선은 $10x-25$ 다. 이 직선의 $x=1$ 과 $x=9$ 에서의 높이 $-15$ 와 $65$ 는 함숫값 $1$ 과 $81$ 이하이고, 두 높이의 평균이 $25$ 다.

## 등호 조건

$\varphi$ 가 엄밀히 볼록하면 등호는 $X$ 가 확률 $1$ 로 상수일 때만 성립한다. 지지선 부등식이 $x\ne m$ 에서 엄밀하므로, $P(X\ne m)\gt 0$ 이면 기댓값을 취한 부등식도 엄밀해진다. $\varphi$ 가 어떤 구간에서 선형이면 $X$ 가 그 구간 안에 들어 있을 때 상수가 아니어도 등호가 된다.

## 조건부 꼴

[조건부 기댓값](conditional-expectation.md)에 대해서도 같은 부등식이 성립한다. $\mathcal G\subseteq\mathcal F$ 가 부분 $\sigma$ 대수이고 $X$ 와 $\varphi(X)$ 가 적분가능하면

$$
\varphi(E\lbrack X\mid\mathcal G\rbrack)\le E\lbrack\varphi(X)\mid\mathcal G\rbrack
$$

가 거의 확실하게 성립한다. 증명은 지지선을 가산 개만 쓰는 것이다. 유리수 점 $q$ 마다 그 점의 지지선 $\ell_q(x)=a_q+b_qx$ 를 하나씩 고르면, 볼록함수는 연속이므로 $I$ 의 내부에서 $\varphi=\sup_q\ell_q$ 다.

직선 하나에서는 조건부 기댓값의 선형성과 단조성으로 부등식이 바로 나온다.

$$
\begin{aligned}
E\lbrack\varphi(X)\mid\mathcal G\rbrack&\ge E\lbrack a_q+b_qX\mid\mathcal G\rbrack\cr
&=\ell_q(E\lbrack X\mid\mathcal G\rbrack)
\end{aligned}
$$

이것이 $q$ 마다 확률 $0$ 인 집합을 빼고 성립한다. 빼는 집합이 가산 개이므로 합쳐도 확률 $0$ 이고, 그 밖에서 $q$ 에 대한 상한을 취하면 좌변이 $\varphi(E\lbrack X\mid\mathcal G\rbrack)$ 이상이 된다. 지지선을 비가산 개 쓰면 빼는 집합이 비가산 개 합쳐져 확률이 $0$ 이라는 보장이 없어서 유리수 점으로 줄인다.

이 꼴에서 $(X_n)$ 이 여과 $(\mathcal F_n)$ 에 대한 [martingale](martingales.md)이고 $\varphi$ 가 볼록이며 $\varphi(X_n)$ 이 적분가능하면 $(\varphi(X_n))$ 이 열마팅게일(submartingale)이 된다. 위 식에 $X=X_{n+1}$, $\mathcal G=\mathcal F_n$ 을 넣으면 $E\lbrack X_{n+1}\mid\mathcal F_n\rbrack=X_n$ 이므로 다음과 같다.

$$
E\lbrack\varphi(X_{n+1})\mid\mathcal F_n\rbrack\ge\varphi(X_n)
$$

## 멱평균의 단조성

$0\lt r\lt s$ 이고 $X\ge 0$ 이면 $E\lbrack X^r\rbrack^{1/r}\le E\lbrack X^s\rbrack^{1/s}$ 다. $s/r\gt 1$ 이므로 $\varphi(x)=x^{s/r}$ 가 $\lbrack 0,\infty)$ 에서 볼록이고, $X^r$ 에 Jensen 부등식을 적용한다.

$$
\begin{aligned}
E\lbrack X^r\rbrack^{s/r}&\le E\lbrack(X^r)^{s/r}\rbrack\cr
&=E\lbrack X^s\rbrack
\end{aligned}
$$

양변을 $1/s$ 제곱해도 순서가 유지되므로 주장이 나온다. $r=1$, $s=2$ 이면 $(E\lbrack X\rbrack)^2\le E\lbrack X^2\rbrack$ 이고, 분산은 그 차 $E\lbrack X^2\rbrack-(E\lbrack X\rbrack)^2$ 이므로 분산이 음이 아니라는 것과 같다. 직관 절의 예에서 그 차는 $41-25=16$ 이다.

# 활용

- [산술-기하 평균 부등식](am-gm-inequality.md)은 $\varphi=-\log$ 에 유한 꼴을 적용한 것이다. $-\log$ 가 볼록이므로 $-\log\sum_i\lambda_i x_i\le-\sum_i\lambda_i\log x_i$ 이고, 양변에 지수를 취하면 $\prod_i x_i^{\lambda_i}\le\sum_i\lambda_i x_i$ 다.
- [KL divergence](kl-divergence.md)(Kullback–Leibler divergence)가 음이 아니라는 것은 $-\log$ 에 Jensen 부등식을 적용해 얻는다. $X\sim p$ 에서 비율 $q(X)/p(X)$ 의 평균은 $\sum_xq(x)=1$ 이므로, KL 의 부호를 바꾼 $E\lbrack\log(q(X)/p(X))\rbrack$ 은 $\log 1=0$ 이하다. [변분 추론](variational-inference.md)에서 증거 하한(evidence lower bound)을 유도하는 단계도 같은 계산이다.
- 위험회피(risk aversion) 효용에서 [기대효용](expected-utility.md)이 기댓값의 효용보다 작다는 진술이 오목함수에 대한 Jensen 부등식이다.
- Doob 최대부등식(Doob's maximal inequality)을 $\vert M_n\vert$ 이나 $M_n^2$ 에 적용할 때, 이 과정이 열마팅게일이라는 것을 조건부 꼴로 얻는다.

# 연관 문서

## 선수지식

- [볼록성](convexity.md)
- [확률변수](random-variables.md)

## 더 알아보기

- [기대효용](expected-utility.md)
- [Hadwiger–Finsler 부등식](hadwiger-finsler-inequality.md)

#probability #analysis #optimization #measure_theory
