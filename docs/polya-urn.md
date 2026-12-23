# Pólya 항아리

# 개요

**Pólya 항아리(Pólya urn)** 는 항아리에서 공을 하나 꺼내 색을 보고, 꺼낸 공과 같은 색의 공을 하나 더해 함께 되돌려 넣기를 되풀이하는 확률 모형이다. 빨간 공 하나와 파란 공 하나로 시작해 이것을 많이 되풀이하면, 처음에 어느 색이 먼저 나왔느냐에 따라 빨간 공의 비율이 서로 다른 값으로 굳어 간다. Pólya 항아리는 그 비율이 굳는 값의 분포를 계산하고, 많이 나온 쪽이 더 많이 나오게 되는 과정을 [베타분포](beta-distribution.md)로 다룬다.

# 직관

빨간 공 하나, 파란 공 하나로 시작해 세 번 꺼낸다. 빨강, 빨강, 파랑 순서로 나올 확률은 꺼낼 때마다 공이 하나씩 늘어나므로 $\frac12\cdot\frac23\cdot\frac14=\frac1{12}$ 이다. 파랑, 빨강, 빨강 순서이면 $\frac12\cdot\frac13\cdot\frac24=\frac1{12}$ 이다.

분모는 순서와 관계없이 $2\cdot 3\cdot 4$ 이다. 분자는 빨강이 나올 때마다 그때의 빨간 공 수 $1,2,\dots$ 가 차례로 곱해지고, 파랑이 나올 때마다 파란 공 수 $1,2,\dots$ 가 차례로 곱해진다. 그래서 분자는 빨강의 개수에만 의존한다. 위의 두 순서에서는 둘 다 $1\cdot2\cdot1$ 이다.

일반적으로 $n$ 번 가운데 빨강이 $k$ 번인 특정한 순서의 확률은 분자가 $k!\thinspace(n-k)!$, 분모가 $2\cdot3\cdots(n+1)=(n+1)!$ 이다. 이런 순서가 $\binom nk$ 가지이므로 빨강이 $k$ 번 나올 확률은 다음과 같다.

$$
\binom nk\cdot\frac{k!\thinspace(n-k)!}{(n+1)!}=\frac{n!}{(n+1)!}=\frac1{n+1}
$$

빨강의 개수는 $0$ 부터 $n$ 까지 모두 같은 확률로 나온다.

$n$ 번 뒤 항아리의 빨간 공 비율은 $(k+1)/(n+2)$ 이고, $k$ 가 $0,\dots,n$ 에 고르게 퍼져 있으므로 이 비율은 $n$ 이 커질 때 $\lbrack 0,1\rbrack$ 의 [균등분포](uniform-distribution.md)로 다가간다.

# 정의

처음에 빨간 공 $a$ 개와 파란 공 $b$ 개가 있고 $c$ 는 양의 정수다. 매번 공을 하나 고르게 꺼내 색을 보고, 그 공과 같은 색의 공 $c$ 개를 더해 함께 되돌려 넣는다. $n$ 번째에 빨강이 나오면 $X_n=1$, 파랑이 나오면 $X_n=0$ 이라 하고, $n$ 번 뒤 빨간 공의 비율을 다음처럼 쓴다.

$$
Z_n=\frac{a+c(X_1+\cdots+X_n)}{a+b+nc}
$$

이 과정이 Pólya 항아리다. 직관 절은 $a=b=c=1$ 인 경우다. 빨강, 빨강, 파랑이 나오면 $Z_1=2/3$, $Z_2=3/4$, $Z_3=3/5$ 이다. $c=2$ 이면 같은 순서에서 빨간 공이 $1,3,5$ 개로 늘어 $Z_1=3/4$, $Z_2=5/6$ 이고, 파랑이 나온 뒤 $Z_3=5/8$ 이다.

# 성질

## 교환가능성

$x_1,\dots,x_n\in\lbrace 0,1\rbrace$ 이고 $k=x_1+\cdots+x_n$ 이면 다음이 성립한다.

$$
P(X_1=x_1,\dots,X_n=x_n)=\frac{\prod_{i=0}^{k-1}(a+ic)\prod_{i=0}^{n-k-1}(b+ic)}{\prod_{i=0}^{n-1}(a+b+ic)}
$$

증명의 요지는 다음과 같다. 직관 절의 계산과 같다. $i$ 번째로 꺼낼 때까지 공이 $i-1$ 번 늘었으므로 분모의 인수는 $a+b+(i-1)c$ 이다. 빨강이 $j$ 번째로 나올 때는 그 전에 빨강이 $j-1$ 번 나왔으므로 빨간 공이 $a+(j-1)c$ 개이고, 파랑도 마찬가지다. 곱의 순서만 바뀔 뿐 인수의 모음은 $k$ 로 정해진다.

확률이 $k$ 에만 의존하므로 $X_1,X_2,\dots$ 의 순서를 바꾸어도 결합분포가 같다. 이런 열을 교환가능(exchangeable)하다고 한다. $X_1$ 과 $X_2$ 는 독립이 아니다. $a=b=c=1$ 이면 첫 공이 빨강일 때 항아리가 빨강 $2$, 파랑 $1$ 이 되므로 $P(X_2=1\mid X_1=1)=\frac23$ 이다. 반면 교환가능성으로 $P(X_2=1)=P(X_1=1)=\frac12$ 다.

## 베타 혼합 표현

$p$ 가 $\mathrm{Beta}(a/c,\thinspace b/c)$ 를 따르고, $p$ 가 주어지면 $Y_1,Y_2,\dots$ 가 독립이고 성공 확률이 $p$ 인 Bernoulli 확률변수라 하자. 그러면 $(X_1,X_2,\dots)$ 와 $(Y_1,Y_2,\dots)$ 는 같은 분포를 따른다.

증명의 요지는 다음과 같다. $\alpha=a/c$, $\beta=b/c$ 로 줄여 쓴다. $p$ 가 주어지면 특정한 순서의 확률은 $p^k(1-p)^{n-k}$ 이고, 이것을 $\mathrm{Beta}(\alpha,\beta)$ 의 밀도에 대해 적분하면 베타 함수의 비가 나온다.

$$
\int_0^1p^k(1-p)^{n-k}\frac{p^{\alpha-1}(1-p)^{\beta-1}}{B(\alpha,\beta)}\thinspace dp=\frac{B(\alpha+k,\thinspace\beta+n-k)}{B(\alpha,\beta)}
$$

$B(x,y)=\Gamma(x)\Gamma(y)/\Gamma(x+y)$ 로 바꾸고 [감마 함수](gamma-function.md)의 함수방정식 $\Gamma(s+1)=s\Gamma(s)$ 를 $k$ 번 되풀이하면 다음이다.

$$
\frac{\Gamma(\alpha+k)}{\Gamma(\alpha)}=\alpha(\alpha+1)\cdots(\alpha+k-1)
$$

그래서 위의 비는 다음과 같다.

$$
\frac{\prod_{i=0}^{k-1}(\alpha+i)\prod_{i=0}^{n-k-1}(\beta+i)}{\prod_{i=0}^{n-1}(\alpha+\beta+i)}
$$

분자와 분모의 인수가 모두 $n$ 개이므로 위아래에 $c^n$ 을 곱하면 $c(\alpha+i)=a+ic$ 가 되어 교환가능성 정리의 식과 같다.

Pólya 항아리는 [de Finetti 정리](de-finetti-theorem.md)가 말하는 교환가능한 열의 혼합 표현을 닫힌 꼴로 보여 주는 예다. 섞는 분포는 베타분포다.

## 비율의 수렴

$Z_n$ 은 [martingale](martingales.md) 이고, 거의 확실하게 극한 $Z_\infty$ 로 수렴하며, $Z_\infty$ 는 $\mathrm{Beta}(a/c,\thinspace b/c)$ 를 따른다.[^1]

증명의 요지는 다음과 같다. $n$ 번 뒤 공이 $N=a+b+nc$ 개이고 빨강이 $NZ_n$ 개이면, 다음 단계의 빨간 공 비율의 [조건부 기댓값](conditional-expectation.md)은 다음과 같다.

$$
\begin{aligned}
&Z_n\cdot\frac{NZ_n+c}{N+c}+(1-Z_n)\cdot\frac{NZ_n}{N+c}\cr
&=\frac{NZ_n+cZ_n}{N+c}=Z_n
\end{aligned}
$$

첫 항은 확률 $Z_n$ 으로 빨강을 꺼내 빨간 공이 $c$ 개 는 경우, 둘째 항은 파랑을 꺼내 빨간 공 수가 그대로인 경우다. 둘째 줄은 분자를 모아 $Z_n$ 으로 묶은 것이다.

$0\le Z_n\le 1$ 이므로 martingale 수렴 정리로 거의 확실한 극한이 있다. 베타 혼합 표현에서 [큰 수의 법칙](law-of-large-numbers.md)으로 $(X_1+\cdots+X_n)/n\to p$ 이다. $Z_n$ 은 같은 합에 상수 $a$ 를 더하고 $nc$ 대신 $a+b+nc$ 로 나눈 것이라 이 평균과의 차가 $0$ 으로 가므로 $Z_\infty=p$ 다.

## 다음 공의 예측

$n$ 번 가운데 빨강이 $k$ 번 나왔을 때 다음이 빨강일 확률은 다음과 같다.

$$
\frac{a+kc}{a+b+nc}
$$

그때 항아리에는 빨간 공이 $a+kc$ 개, 공이 모두 $a+b+nc$ 개 있기 때문이다. $a=b=c=1$ 이면 $(k+1)/(n+2)$ 이고, [Laplace 계승 규칙](rule-of-succession.md)과 같은 값이다.

베타 혼합 표현으로 보면 같은 값이 Bayes 추론에서도 나온다. 사전분포 $\mathrm{Beta}(1,1)$ 이 균등분포이고, 빨강 $k$ 번과 파랑 $n-k$ 번을 본 뒤의 사후분포는 $\mathrm{Beta}(1+k,\thinspace1+n-k)$ 이며, 그 평균이 $(k+1)/(n+2)$ 다. 균등 사전분포를 둔 [Bayes 추론](bayesian-inference.md)의 예측과 Pólya 항아리의 추출 규칙이 같은 확률을 준다.

색이 $m$ 가지이면 극한 비율 벡터는 [Dirichlet 분포](dirichlet-distribution.md)를 따른다.

## 넣는 규칙을 바꾼 항아리

꺼낸 공이 빨강이면 빨강 $\alpha$ 개와 파랑 $\beta$ 개를, 파랑이면 파랑 $\alpha$ 개와 빨강 $\beta$ 개를 넣는다고 하자. $\alpha=c$, $\beta=0$ 이면 Pólya 항아리다. 공의 총수가 대략 $(\alpha+\beta)n$ 이므로 빨강의 비율 $Z_n$ 은 보폭이 대략 $1/((\alpha+\beta)n)$ 인 [확률근사](stochastic-approximation.md)다. 비율이 $z$ 일 때 한 번에 더해지는 빨간 공의 기댓값은 $z\alpha+(1-z)\beta$ 이고, 비율을 $z$ 로 유지하려면 더해지는 $\alpha+\beta$ 개 가운데 $(\alpha+\beta)z$ 개가 빨강이어야 한다. 그 차가 평균 변화량이다.

$$
\begin{aligned}
h(z)&=z\alpha+(1-z)\beta-(\alpha+\beta)z\cr
&=\beta(1-2z)
\end{aligned}
$$

$\beta\gt 0$ 이면 [확률근사의 상미분방정식 방법](ode-method.md)의 방정식 $\dot z=\beta(1-2z)$ 가 모든 해를 $1/2$ 로 보내므로 $Z_n\to 1/2$ 이 거의 확실하게 성립한다. $\beta=0$ 이면 $h\equiv 0$ 이라 방정식이 극한을 정하지 못하고, 앞 절대로 극한이 베타분포를 따르는 확률변수다.

꺼낼 확률을 빨간 공 수 $R$, 파란 공 수 $B$ 에 대해 $R^\gamma/(R^\gamma+B^\gamma)$ 로 바꾸고 꺼낸 색의 공을 하나씩 넣으면, 평균 변화량은 $h(z)=p(z)-z$, $p(z)=z^\gamma/(z^\gamma+(1-z)^\gamma)$ 다. $p$ 를 미분해 $z=1/2$ 을 넣으면 다음이다.

$$
\begin{aligned}
p^\prime(z)&=\frac{\gamma z^{\gamma-1}(1-z)^{\gamma-1}}{\bigl(z^\gamma+(1-z)^\gamma\bigr)^2}\cr
p^\prime(1/2)&=\frac{\gamma\cdot2^{2-2\gamma}}{\bigl(2\cdot2^{-\gamma}\bigr)^2}=\gamma
\end{aligned}
$$

그래서 $h^\prime(1/2)=\gamma-1$ 이다. $\gamma\gt 1$ 이면 이 값이 양수라 $1/2$ 에서 조금 벗어난 비율이 더 멀어지는 쪽으로 밀리므로 평형점 $1/2$ 은 불안정하고, Pemantle 의 불안정 평형점 회피 정리로 $Z_n$ 은 $0$ 이나 $1$ 로 간다. 한 색이 결국 거의 모든 공을 차지한다.

# 활용

- 비모수 Bayes 추론에서 [Dirichlet 과정](dirichlet-process.md)의 표본은 새 색을 계속 더할 수 있는 Pólya 항아리로 뽑는다. 이 추출 규칙을 Blackwell–MacQueen 항아리(Blackwell–MacQueen urn)라 한다.[^2]
- 연결이 많은 정점에 새 간선이 더 잘 붙는 연결망 성장 모형, 먼저 앞선 제품이 더 많이 팔리는 시장 점유 모형처럼 많이 나온 것이 더 많이 나오는 과정을 이 항아리로 모형화한다. 극한 점유율이 처음 몇 번의 결과에 따라 무작위한 값으로 정해진다.

[^1]: R. Durrett, *Probability: Theory and Examples*, 5th ed., Cambridge University Press (2019), §4.3. Pólya 항아리의 비율 martingale 과 베타 극한.
[^2]: D. Blackwell, J. B. MacQueen, "Ferguson distributions via Pólya urn schemes", *Annals of Statistics* 1 (1973), 353–355.

# 연관 문서

## 선수지식

- [베타분포](beta-distribution.md)
- [Martingale](martingales.md)

## 더 알아보기

- [Dirichlet 과정](dirichlet-process.md)
- [Barabási–Albert 모형](barabasi-albert-model.md)

#probability #statistics
