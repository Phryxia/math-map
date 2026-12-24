# Grüss 부등식

# 개요

**Grüss 부등식(Grüss inequality)** 은 두 양의 값이 각각 정해진 구간 안에 있을 때, 곱의 평균과 평균의 곱의 차가 두 구간 길이의 곱의 $1/4$ 을 넘지 않는다는 부등식이다. 시험 점수가 $0$ 점에서 $10$ 점 사이이고 공부 시간이 $0$ 시간에서 $4$ 시간 사이라는 것만 알 때, 두 양이 얼마나 함께 움직일 수 있는지를 묻는다고 하자. 확률변수로 쓰면 그 차는 [공분산](covariance.md)이고, Grüss 부등식은 범위만으로 공분산의 절댓값이 $10\cdot 4/4=10$ 이하임을 준다. 증명은 공분산을 분산으로 누르는 Cauchy–Schwarz 부등식과, 범위가 정해진 확률변수의 분산 상한 하나로 이루어진다.

# 직관

시험 점수 $X$ 와 공부 시간 $Y$ 가 가장 강하게 함께 움직이는 경우를 만든다. 학생의 절반은 $4$ 시간을 공부하고 $10$ 점을, 나머지 절반은 공부하지 않고 $0$ 점을 받는다고 하자. 평균은 $\mathbb E\lbrack X\rbrack=5$, $\mathbb E\lbrack Y\rbrack=2$ 이고, $XY$ 는 절반의 학생에게 $40$, 나머지에게 $0$ 이라 $\mathbb E\lbrack XY\rbrack=20$ 이다. 그래서 공분산은 $20-5\cdot 2=10$ 이다.

이 경우가 가장 크다는 것은 두 단계로 본다. 공분산의 크기는 두 분산의 기하평균을 넘지 못한다. 그리고 $0$ 과 $10$ 사이의 값으로 분산을 가장 크게 하려면 값을 양 끝에 절반씩 몰아야 한다. 위의 예는 두 변수가 모두 양 끝에 절반씩 있고 같은 학생에게서 함께 커지므로 두 단계에서 모두 등호가 성립한다.

10 점을 받은 학생이 공부하지 않은 학생이라면 $\mathbb E\lbrack XY\rbrack=0$ 이라 공분산이 $-10$ 이다. 그래서 부등식은 절댓값으로 쓴다.

# 정의

## 확률변수 꼴

확률변수 $X$ 와 $Y$ 가 상수 $m\le M$, $n\le N$ 에 대해 거의 확실히 $m\le X\le M$, $n\le Y\le N$ 이면 다음이 성립한다는 것이 Grüss 부등식이다[^1].

$$
\bigl\vert\mathrm{Cov}(X,Y)\bigr\vert=\bigl\vert\mathbb E\lbrack XY\rbrack-\mathbb E\lbrack X\rbrack\thinspace\mathbb E\lbrack Y\rbrack\bigr\vert\le\frac{(M-m)(N-n)}{4}
$$

직관 절의 예는 $m=0$, $M=10$, $n=0$, $N=4$ 이고 공분산 $10$ 이 상한 $10\cdot 4/4$ 와 같다.

## 적분 꼴

구간 $\lbrack a,b\rbrack$ 위의 적분가능 함수 $h$, $g$ 가 $m\le h\le M$, $n\le g\le N$ 을 만족하면 다음이 성립한다. $\lbrack a,b\rbrack$ 에서 균등하게 뽑은 점 $t$ 에 대해 $X=h(t)$, $Y=g(t)$ 로 두면 확률변수 꼴과 같은 식이다.

$$
\biggl\vert\frac{1}{b-a}\int_a^b hg\thinspace dt-\frac{1}{b-a}\int_a^b h\thinspace dt\cdot\frac{1}{b-a}\int_a^b g\thinspace dt\biggr\vert\le\frac{(M-m)(N-n)}{4}
$$

예. $\lbrack 0,1\rbrack$ 에서 $h(t)=t$, $g(t)=t^2$ 이면 $m=n=0$, $M=N=1$ 이다. 곱의 평균은 $1/4$, 평균의 곱은 $(1/2)(1/3)=1/6$ 이라 차가 $1/12$ 이고, 상한 $1/4$ 이하다.

# 성질

## 분산의 상한

확률변수 $X$ 가 거의 확실히 $m\le X\le M$ 이고 $\mu=\mathbb E\lbrack X\rbrack$ 이면 다음 항등식이 성립한다. 두 변을 전개하면 모두 $\mathbb E\lbrack X^2\rbrack-\mu^2$ 이 된다.

$$
\mathrm{Var}(X)=(M-\mu)(\mu-m)-\mathbb E\bigl\lbrack(M-X)(X-m)\bigr\rbrack
$$

$(M-X)(X-m)\ge 0$ 이므로 마지막 항은 $0$ 이상이고, 다음 두 부등식이 나온다.

$$
\mathrm{Var}(X)\le(M-\mu)(\mu-m)\le\frac{(M-m)^2}{4}
$$

둘째 부등식은 $M-\mu$ 와 $\mu-m$ 의 합이 $M-m$ 으로 정해져 있을 때 곱이 두 수가 같을 때 가장 크다는 산술-기하 평균 부등식이다. 앞의 것을 Bhatia–Davis 부등식이라 하고, 평균을 쓰지 않는 뒤의 것을 Popoviciu 의 분산 부등식이라 한다[^2][^3].

- Bhatia–Davis 부등식은 $X$ 가 $m$ 과 $M$ 두 값만 가질 때 등호가 성립한다. 항등식의 마지막 항이 그때 $0$ 이기 때문이다.
- Popoviciu 의 분산 부등식은 거기에 더해 $\mu=(m+M)/2$ 일 때, 곧 확률이 양 끝에 절반씩 있을 때 등호가 성립한다.

값이 $k$ 개인 표본에 같은 무게를 주면 확률을 양 끝에 절반씩 둘 수 없는 경우가 있다. $j$ 개를 $M$ 에, 나머지를 $m$ 에 두면 분산은 $j(k-j)(M-m)^2/k^2$ 이고, $k=3$ 이면 가장 큰 값이 $\frac{2}{9}(M-m)^2$ 으로 $\frac14(M-m)^2$ 보다 작다.

## 증명

[Cauchy–Schwarz 부등식](cauchy-schwarz.md)을 $X-\mathbb E\lbrack X\rbrack$ 와 $Y-\mathbb E\lbrack Y\rbrack$ 에 쓰면 $\mathrm{Cov}(X,Y)^2\le\mathrm{Var}(X)\mathrm{Var}(Y)$ 다. 두 분산에 Popoviciu 의 분산 부등식을 쓰면 다음이 나온다.

$$
\mathrm{Cov}(X,Y)^2\le\frac{(M-m)^2}{4}\cdot\frac{(N-n)^2}{4}
$$

양변의 제곱근을 취하면 Grüss 부등식이다. Bhatia–Davis 부등식을 쓰면 평균을 아는 경우의 더 좁은 상한이 나온다.

$$
\bigl\vert\mathrm{Cov}(X,Y)\bigr\vert\le\sqrt{(M-\mu_X)(\mu_X-m)(N-\mu_Y)(\mu_Y-n)}
$$

## 상수 1/4 은 줄일 수 없다

$X$ 가 확률 $1/2$ 씩 $m$ 과 $M$ 을 갖고, $X=M$ 일 때 $Y=N$, $X=m$ 일 때 $Y=n$ 이라 하자. 그러면 $\mathbb E\lbrack XY\rbrack=(MN+mn)/2$ 이고 $\mathbb E\lbrack X\rbrack\mathbb E\lbrack Y\rbrack=(M+m)(N+n)/4$ 이라 공분산은 다음과 같다.

$$
\frac{2MN+2mn-(M+m)(N+n)}{4}=\frac{MN-Mn-mN+mn}{4}=\frac{(M-m)(N-n)}{4}
$$

직관 절의 예가 이 경우다. 그래서 $1/4$ 을 더 작은 상수로 바꾸면 부등식이 틀린다.

## Chebyshev 합 부등식과의 관계

[재배열 부등식](rearrangement-inequality.md) 문서의 Chebyshev 합 부등식은 두 수열이 같은 순서로 놓이면 곱의 평균이 평균의 곱 이상이라는 부호를 준다. Grüss 부등식은 순서에 대한 가정 없이 그 차의 크기를 범위로 누른다. 같은 순서인 두 수열에 둘을 함께 쓰면 차가 $0$ 과 $(M-m)(N-n)/4$ 사이에 있다.

# 활용

- 곱의 평균 어림. 두 양의 평균과 범위만 알 때 곱의 평균 $\mathbb E\lbrack XY\rbrack$ 를 $\mathbb E\lbrack X\rbrack\mathbb E\lbrack Y\rbrack$ 로 어림하면, 그 오차가 $(M-m)(N-n)/4$ 이하임을 보장한다.
- 수치적분의 오차. 적분 꼴에서 $\int hg$ 를 두 적분의 곱으로 바꿀 때 생기는 오차를 함수의 범위만으로 누른다.
- [집중 부등식](concentration-inequalities.md)의 Hoeffding 보조정리. 평균이 $0$ 이고 $\lbrack a,b\rbrack$ 에 갇힌 확률변수의 로그 적률생성함수 $\psi$ 에서 $\psi''(\lambda)$ 는 $\lbrack a,b\rbrack$ 위 분포의 분산이라, Popoviciu 의 분산 부등식으로 $(b-a)^2/4$ 이하다. 두 번 적분하면 $\psi(\lambda)\le\lambda^2(b-a)^2/8$ 이 나온다.

[^1]: H. R. Moradi, S. Furuichi, Z. Heydarbeygi, M. Sababheh, "Revisiting the Grüss inequality", arXiv:2009.07452.
[^2]: Wikipedia, "Popoviciu's inequality on variances", https://en.wikipedia.org/wiki/Popoviciu%27s_inequality_on_variances
[^3]: Wikipedia, "Bhatia–Davis inequality", https://en.wikipedia.org/wiki/Bhatia%E2%80%93Davis_inequality

# 연관 문서

## 선수지식

- [공분산](covariance.md)

## 더 알아보기

아직 연결한 문서가 없다.

#analysis #probability #statistics
