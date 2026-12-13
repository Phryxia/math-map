# Doob h 변환

# 개요

**Doob h 변환(Doob h-transform)** 은 Markov 과정을 어떤 사건이 일어난다는 조건 아래에서 본 과정으로 바꾸는 방법이다. 1 원씩 걸고 동전을 던지는 도박꾼이 1 원으로 시작해 4 원에 이르거나 돈을 다 잃으면 멈춘다고 하자. 결국 4 원에 이른 판만 모았을 때 각 걸음이 어떤 확률로 오르내렸는지가 물음이다. h 변환은 원래 걸음의 확률에 그 사건이 일어날 확률의 비를 곱해 이 확률을 준다.

# 직관

상태 $0,1,2,3,4$ 위에서 매 걸음 확률 $1/2$ 로 $1$ 오르거나 $1$ 내리고, $0$ 이나 $4$ 에 닿으면 멈추는 걷기를 본다. $x$ 에서 출발해 $0$ 보다 $4$ 에 먼저 닿을 확률은 $h(x)=x/4$ 다. [Martingale](martingales.md) 문서의 도박꾼 파산 절에서 계산한 값이다.

$x$ 에서 한 걸음 오른 뒤 $4$ 에 먼저 닿을 확률은 $h(x+1)$ 이다. 그래서 $4$ 에 닿는다는 조건 아래에서 첫 걸음이 오를 확률은 다음과 같다.

$$
\frac{\frac12h(x+1)}{h(x)}=\frac{x+1}{2x}
$$

$x=1$ 이면 $1$, $x=2$ 이면 $3/4$, $x=3$ 이면 $2/3$ 이다. 내릴 확률은 $(x-1)/(2x)$ 이고 $x=1$ 에서 $0$ 이다. $4$ 에 닿은 판은 $1$ 원에서 한 번도 $0$ 원으로 내려가지 않았으므로 맞는 값이다.

조건 아래의 걸음 확률은 원래 확률 $1/2$ 에 $h(y)/h(x)$ 를 곱한 것이다. 오를 확률과 내릴 확률을 더하면 다음과 같다.

$$
\frac{\frac12h(x+1)+\frac12h(x-1)}{h(x)}=1
$$

분자가 $h(x)$ 와 같은 것은 첫 걸음으로 나누어 계산해도 $4$ 에 먼저 닿을 확률이 같기 때문이다. 이 등식, 곧 한 걸음 뒤의 평균이 지금 값과 같다는 등식을 만족하는 $h$ 를 조화함수라 하고, 걸음 확률에 $h$ 의 비를 곱하는 연산을 h 변환이라 한다.

# 정의

## 조화함수

$S$ 를 셀 수 있는 집합이라 하고, $P$ 를 $S$ 위의 음이 아닌 행렬로서 각 행의 합이 $1$ 이하인 것이라 하자. [Markov 연쇄](markov-chains.md)가 $x$ 에서 $y$ 로 갈 확률이 $P(x,y)$ 이고, 행의 합이 $1$ 에 모자란 만큼은 연쇄가 사라지는 확률이다. 함수 $h:S\to\lbrack 0,\infty)$ 가 모든 $x$ 에서 다음을 만족하면 **조화함수(harmonic function)** 라 한다.

$$
h(x)=\sum_{y\in S}P(x,y)\thinspace h(y)
$$

직관 절의 걷기에서는 $S=\lbrace 1,2,3,4\rbrace$ 이고 $4$ 는 그 자리에 머문다($P(4,4)=1$). $1$ 에서 $0$ 으로 가는 확률 $1/2$ 는 사라지는 확률이다. $h(x)=x/4$ 가 조화함수다. $x=1$ 에서 $\frac12h(2)=1/4=h(1)$ 이고, $x=3$ 에서 $\frac12h(2)+\frac12h(4)=3/4=h(3)$ 이다.

## h 변환

$h$ 가 조화함수이고 $S^+=\lbrace x:h(x)\gt 0\rbrace$ 이면 $S^+$ 위의 다음 행렬은 각 행의 합이 $1$ 인 전이행렬이다.

$$
P^h(x,y)=\frac{P(x,y)\thinspace h(y)}{h(x)}
$$

$P^h$ 를 따르는 Markov 연쇄를 $P$ 의 **Doob h 변환** 이라 한다. 직관 절의 $P^h(x,x+1)=(x+1)/(2x)$ 가 이 식이다.

## 확산의 h 변환

$\mathbb R^d$ 의 열린 집합 $U$ 에서 [확률미분방정식](stochastic-differential-equations.md) $dX=dB+b(X)\thinspace dt$ 의 해를 보고, $X$ 가 $U$ 를 벗어나면 사라진다고 하자. 생성자는 $Lf=\frac12\Delta f+b\cdot\nabla f$ 다. 이산 경우의 $P^h f=\frac1hP(hf)$ 에 해당하는 것은 $\frac1hL(hf)$ 다. 곱의 미분으로 $\Delta(hf)=f\Delta h+2\nabla h\cdot\nabla f+h\Delta f$ 이므로 다음과 같다.

$$
L(hf)=f\thinspace Lh+h\thinspace Lf+\nabla h\cdot\nabla f
$$

$U$ 에서 양수이고 $Lh=0$ 인 $h$ 를 잡아 양변을 $h$ 로 나누면 첫 항이 사라진다.

$$
\frac1hL(hf)=Lf+\nabla\log h\cdot\nabla f
$$

우변은 표류가 $b+\nabla\log h$ 인 확산의 생성자다. 이 확산이 $X$ 의 h 변환이다.

$U=(0,\infty)$ 에서 [Brown 운동](brownian-motion.md)을 보고 $h(x)=x$ 로 두면 $h^{\prime\prime}=0$ 이므로 $Lh=0$ 이고, h 변환은 $dX=dB+dt/X$ 다. 이것이 3차원 [Bessel 과정](bessel-processes.md)이다. 직관 절의 $h(x)=x/4$ 와 같이 $0$ 에 가까울수록 위로 미는 표류가 커진다.

# 성질

## 조건부 분포

$A$ 를 연쇄가 사라지기 전에 집합 $F$ 에 닿는 사건이라 하고 $h(x)=\Pr_x(A)$ 로 두면, $h$ 는 조화함수이고 $x\in S^+$ 에서 출발한 $P^h$ 연쇄의 분포는 $A$ 를 조건으로 한 원래 연쇄의 분포와 같다. $F$ 밖의 $x$ 에서 Markov 성질로 $\Pr_x(X_1=y,\thinspace A)=P(x,y)h(y)$ 이고, 이것을 $h(x)$ 로 나누면 $P^h(x,y)$ 이다.

확률이 $0$ 인 사건도 극한으로 조건에 넣는다. Brown 운동이 $0$ 에 영영 닿지 않을 확률은 $0$ 이다. 그런데 $N$ 에 $0$ 보다 먼저 닿을 확률 $h_N(x)=x/N$ 에서 비 $h_N(y)/h_N(x)=y/x$ 는 $N$ 과 무관하다. 그래서 $N\to\infty$ 의 극한이 3차원 Bessel 과정이고, 이 과정을 $0$ 에 닿지 않도록 조건을 건 Brown 운동이라 한다.

## 경로의 밀도

처음 $n$ 걸음의 경로 $x_0,x_1,\dots,x_n$ 의 확률은 걸음마다의 확률을 곱한 것이다. 각 걸음에 붙은 비 $h(x_k)/h(x_{k-1})$ 가 이웃끼리 분자와 분모로 소거된다.

$$
\begin{aligned}
\prod_{k=1}^nP^h(x_{k-1},x_k)
&=\prod_{k=1}^nP(x_{k-1},x_k)\cdot\frac{h(x_1)}{h(x_0)}\cdots\frac{h(x_n)}{h(x_{n-1})}\cr
&=\prod_{k=1}^nP(x_{k-1},x_k)\cdot\frac{h(x_n)}{h(x_0)}
\end{aligned}
$$

곧 $P^h$ 아래 경로 확률은 원래 경로 확률에 끝점과 시작점의 비를 곱한 것이다. 직관 절에서 $1\to 2\to 3\to 4$ 의 확률은 원래 $1/8$ 이고, $h(4)/h(1)=4$ 를 곱해 $1/2$ 이다. 걸음 확률 $1\cdot\frac34\cdot\frac23=\frac12$ 와 같다.

그래서 $n$ 걸음까지의 사건에서 $P^h$ 의 분포는 원래 분포에 밀도 $h(X_n)/h(X_0)$ 를 곱한 것이다. $h$ 가 조화함수이므로 $h(X_n)$ 은 원래 연쇄에서 [martingale](martingales.md)이다. 확산에서는 이 밀도가 표류 $\nabla\log h$ 를 더하는 [Girsanov 정리](girsanov.md)의 밀도와 같다.

## 시간에 의존하는 h 와 Brown 다리

$h(t,x)$ 가 $\partial_th+Lh=0$ 을 만족하면 같은 계산으로 시각 $t$ 의 표류가 $b+\nabla_x\log h(t,x)$ 인 확산을 얻는다. 1차원 Brown 운동에서 $h(t,x)$ 를 시각 $T$ 에 $y$ 에 있을 확률밀도, 곧 분산 $T-t$ 인 정규밀도 $p_{T-t}(y-x)$ 로 두면 다음이 나온다.

$$
\partial_x\log p_{T-t}(y-x)=\frac{y-x}{T-t}
$$

그래서 h 변환은 $dX=dB+\frac{y-X}{T-t}\thinspace dt$ 이고, 이것은 시각 $T$ 에 $y$ 에 있도록 조건을 건 [Brown 다리](brownian-bridge.md)다.

## 합성

$g$ 가 $P^h$ 의 조화함수일 필요충분조건은 $gh$ 가 $P$ 의 조화함수인 것이고, 그때 $(P^h)^g=P^{gh}$ 다. 정의에 넣으면 비가 그대로 곱해진다.

$$
\begin{aligned}
(P^h)^g(x,y)&=\frac{P(x,y)h(y)}{h(x)}\cdot\frac{g(y)}{g(x)}\cr
&=\frac{P(x,y)\thinspace(gh)(y)}{(gh)(x)}
\end{aligned}
$$

조화 조건도 같은 방식으로 $\sum_yP^h(x,y)g(y)=g(x)$ 의 양변에 $h(x)$ 를 곱하면 $\sum_yP(x,y)(gh)(y)=(gh)(x)$ 가 된다. 조건을 두 번 거는 것은 두 조화함수의 곱으로 한 번 거는 것과 같다.

# 활용

- Pitman 정리. Bessel 과정 문서의 Pitman 정리는 Brown 운동 $B$ 와 그 최댓값 $M$ 으로 만든 $2M-B$ 가 3차원 Bessel 과정이라는 정리다. h 변환으로 보면 $2M-B$ 는 $0$ 에 닿지 않도록 조건을 건 Brown 운동과 같은 분포를 갖는다.
- 생존을 조건으로 한 분지과정. 자손 수의 평균이 $1$ 인 [분지과정](branching-processes.md)에서 개체 수 $Z_n$ 은 martingale 이므로 $h(k)=k$ 는 $0$ 에서 사라지는 전이행렬의 조화함수다. h 변환 $P^h(k,j)=P(k,j)\thinspace j/k$ 는 영원히 살아남는다는 조건을 극한으로 건 과정이고, Q 과정(Q-process)이라 한다[^2].
- 부딪히지 않는 Brown 운동. $n$ 개의 독립인 Brown 운동 $x_1\lt\dots\lt x_n$ 에서 [Vandermonde 행렬](vandermonde-matrices.md)의 행렬식 $h(x)=\prod_{i\lt j}(x_j-x_i)$ 는 $\Delta h=0$ 을 만족하고 입자가 부딪히면 $0$ 이 된다. 이 h 변환은 영영 부딪히지 않도록 조건을 건 입자계이고, 표류는 $\sum_{j\ne i}1/(x_i-x_j)$ 다. 이 계는 Dyson Brown 운동(Dyson Brownian motion)이며, Hermite 행렬의 성분이 Brown 운동일 때 고윳값이 움직이는 과정과 같다[^3].
- 경계 행동. Doob 은 이 변환을 도입해 영역 안의 Brown 운동이 경계의 한 점으로 나가도록 조건을 걸고, 양의 조화함수가 경계에서 갖는 극한을 이 조건부 과정으로 연구했다[^1]. 경계의 점들과 그 점으로 나가는 조건에 대응하는 조화함수는 [Martin 경계](martin-boundary.md)로 정해진다.

[^1]: J. L. Doob, "Conditional Brownian motion and the boundary limits of harmonic functions", Bulletin de la Société Mathématique de France 85 (1957), 431–458.
[^2]: K. B. Athreya, P. E. Ney, *Branching Processes*, Springer (1972), 1장.
[^3]: D. J. Grabiner, "Brownian motion in a Weyl chamber, non-colliding particles, and random matrices", Annales de l'Institut Henri Poincaré, Probabilités et Statistiques 35 (1999), 177–204.

# 연관 문서

## 선수지식

- [Markov 연쇄](markov-chains.md)
- [확률미분방정식](stochastic-differential-equations.md)

## 더 알아보기

- [Martin 경계](martin-boundary.md)

#probability #analysis
