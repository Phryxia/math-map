# 예언자 부등식

# 개요

**예언자 부등식(prophet inequality)** 은 값을 하나씩 보며 그 자리에서 받을지 정하는 사람이, 모든 값을 미리 아는 사람에 비해 얼마나 잃는지를 재는 부등식이다. 중고차를 팔 때 첫날 들어온 제안은 확실히 1 이고 둘째 날 제안은 확률 1/10 로 10, 나머지 경우 0 이라면, 첫날 제안을 거절할지 정해야 한다. 예언자 부등식은 값들의 분포를 알면 문턱 하나를 정해 처음 그 문턱을 넘는 값을 받는 규칙만으로 미리 아는 사람이 얻는 기댓값의 절반 이상을 얻는다고 보장한다.

# 직관

중고차 예에서 둘째 날까지 기다린 뒤 두 제안 가운데 큰 것을 고를 수 있는 사람을 예언자라 부른다. 예언자는 확률 $9/10$ 로 첫날의 $1$ 을, 확률 $1/10$ 로 둘째 날의 $10$ 을 받으므로 기댓값은 $0.9+1=1.9$ 다.

그 자리에서 정해야 하는 사람은 [최적 정지](optimal-stopping.md)의 역방향 귀납으로 푼다. 둘째 날까지 가면 그날 제안을 받을 수밖에 없고 그 기댓값은 $10\cdot 0.1=1$ 이다. 첫날에는 지금 받는 $1$ 과 기다리는 $1$ 을 비교하는데 둘이 같으므로, 어느 쪽을 택해도 기댓값은 $1$ 이다. 예언자의 $1.9$ 와 견주면 절반을 조금 넘는다.

둘째 날의 제안을 확률 $\varepsilon$ 으로 $1/\varepsilon$, 나머지 경우 $0$ 으로 바꾸면 예언자의 기댓값은 $2-\varepsilon$ 이고 그 자리에서 정하는 사람의 기댓값은 그대로 $1$ 이다. $\varepsilon$ 을 줄이면 비율이 $1/2$ 로 간다.

반대 방향의 보장도 문턱 하나로 얻는다. 예언자의 기댓값의 절반인 $0.95$ 를 문턱으로 두고 처음 $0.95$ 이상인 제안을 받으면, 이 예에서는 첫날의 $1$ 을 받는다. 어떤 분포에서도 이 규칙의 기댓값이 예언자의 절반 이상이라는 것이 이 부등식이다.

# 정의

$X_1,\dots,X_n$ 은 서로 독립인 음이 아닌 [확률변수](random-variables.md)이고 각각의 분포는 알려져 있다. $\mathcal F_i$ 는 $X_1,\dots,X_i$ 가 생성하는 정보다. 정지시간 $\tau$ 는 $\lbrace 1,\dots,n,\infty\rbrace$ 에 값을 갖고 $\lbrace\tau=i\rbrace\in\mathcal F_i$ 를 만족하며, $\tau=\infty$ 이면 아무것도 받지 않으므로 $X_\infty=0$ 으로 둔다.

**도박꾼의 값(gambler's value)** 은 정지시간으로 얻는 기대 보상의 최댓값이다.

$$
V=\sup_\tau\thinspace\mathbb E\lbrack X_\tau\rbrack
$$

**예언자의 값(prophet's value)** 은 모든 값을 미리 보고 가장 큰 것을 고를 때의 기댓값 $\mathbb E\lbrack\max_i X_i\rbrack$ 이다. 직관 절의 예에서 $V=1$ 이고 예언자의 값은 $1.9$ 다.

**문턱 규칙(threshold rule)** 은 실수 $T$ 를 하나 정해 처음 $X_i\ge T$ 인 시각에 멈추는 정지시간이다.

$$
\tau_T=\min\lbrace i:\thinspace X_i\ge T\rbrace
$$

그런 $i$ 가 없으면 $\tau_T=\infty$ 다. 직관 절에서 $T=0.95$ 로 둔 규칙은 $\tau_T=1$ 이다.

모든 독립 분포에 대해 $V\ge\alpha\thinspace\mathbb E\lbrack\max_i X_i\rbrack$ 가 성립하는 가장 큰 $\alpha$ 를 그 문제의 **경쟁비(competitive ratio)** 라 한다. 이 말은 [온라인 알고리즘](online-algorithms.md)의 경쟁비와 같은 뜻이다.

# 성질

## Krengel–Sucheston 정리

서로 독립인 음이 아닌 $X_1,\dots,X_n$ 에 대해 다음이 성립한다.

$$
\mathbb E\lbrack\max_i X_i\rbrack\le 2\sup_\tau\mathbb E\lbrack X_\tau\rbrack
$$

U. Krengel 과 L. Sucheston 이 D. J. H. Garling 의 논법으로 증명했다[^1]. 직관 절의 $\varepsilon$ 예가 상수 $2$ 를 줄일 수 없음을 보인다. 다음 절의 문턱 규칙은 정지시간 가운데 하나이므로 $\sup_\tau\mathbb E\lbrack X_\tau\rbrack\ge\mathbb E\lbrack X_{\tau_T}\rbrack\ge\mathbb E\lbrack M\rbrack/2$ 이고, 이것으로도 이 부등식이 증명된다.

## 문턱 규칙의 보장

$M=\max_i X_i$ 로 두고 $T=\mathbb E\lbrack M\rbrack/2$ 로 잡으면 $\mathbb E\lbrack X_{\tau_T}\rbrack\ge\mathbb E\lbrack M\rbrack/2$ 다[^2].

증명은 다음과 같다. $p=\Pr(M\ge T)$ 로 두고 $x^+=\max\lbrace x,0\rbrace$ 로 쓴다. 규칙은 어떤 값이 $T$ 이상이 되면 멈추므로 멈출 확률이 $p$ 다. 멈추면 적어도 $T$ 를 받고, 시각 $i$ 에 멈추면 그 위로 $(X_i-T)^+$ 를 더 받는다.

시각 $i$ 에 멈추는 것은 앞의 값이 모두 $T$ 미만이고 $X_i\ge T$ 인 것이다. $X_i\lt T$ 이면 $(X_i-T)^+=0$ 이므로, 둘째 조건은 빼고 곱해도 같은 값이다. 그래서 다음이 성립한다.

$$
\begin{aligned}
\mathbb E\lbrack X_{\tau_T}\rbrack
&=pT\cr
&\quad+\sum_{i=1}^n\mathbb E\bigl\lbrack\mathbf 1\lbrace\max_{j\lt i}X_j\lt T\rbrace\thinspace(X_i-T)^+\bigr\rbrack\cr
&=pT\cr
&\quad+\sum_{i=1}^n\Pr(\max_{j\lt i}X_j\lt T)\thinspace\mathbb E\lbrack(X_i-T)^+\rbrack
\end{aligned}
$$

둘째 등호에서 $X_i$ 가 앞의 값들과 독립인 것을 썼다. 앞의 값들이 $T$ 미만일 확률은 모든 값이 $T$ 미만일 확률 $1-p$ 이상이다.

한편 $M$ 이 $T$ 를 넘는 만큼은 어느 한 $X_i$ 가 $T$ 를 넘는 만큼이므로 $M-T\le\max_i(X_i-T)^+\le\sum_i(X_i-T)^+$ 이다. 두 사실을 넣으면 다음이 나온다.

$$
\begin{aligned}
\mathbb E\lbrack X_{\tau_T}\rbrack&\ge pT+(1-p)\sum_i\mathbb E\lbrack(X_i-T)^+\rbrack\cr
&\ge pT+(1-p)(\mathbb E\lbrack M\rbrack-T)\cr
&=pT+(1-p)T=T
\end{aligned}
$$

마지막 줄에서 $\mathbb E\lbrack M\rbrack-T=T$ 를 썼다. $p$ 가 얼마든 결론이 같으므로 분포가 이산이어도 된다.

## 중앙값 문턱

$M$ 의 분포가 연속이면 $\Pr(M\ge T)=1/2$ 인 $T$ 를 문턱으로 잡아도 같은 보장이 나온다. 위 첫 부등식에 $p=1/2$ 을 넣고 $\sum_i\mathbb E\lbrack(X_i-T)^+\rbrack\ge\mathbb E\lbrack M\rbrack-T$ 를 쓰면 다음이 나온다.

$$
\begin{aligned}
\mathbb E\lbrack X_{\tau_T}\rbrack
&\ge\tfrac12\Bigl(T+\sum_i\mathbb E\lbrack(X_i-T)^+\rbrack\Bigr)\cr
&\ge\tfrac12\bigl(T+\mathbb E\lbrack M\rbrack-T\bigr)=\tfrac12\mathbb E\lbrack M\rbrack
\end{aligned}
$$

앞 절과 달리 $T$ 를 정하는 데 $\mathbb E\lbrack M\rbrack$ 이 필요 없다. E. Samuel-Cahn 이 이 규칙을 처음 제시했다[^3].

## 같은 분포의 경우

$X_1,\dots,X_n$ 이 서로 독립이고 분포가 모두 같으면 경쟁비가 $1/2$ 보다 크다. T. P. Hill 과 R. P. Kertz 가 이 경우의 경쟁비에 하한을 주었고[^4], J. Correa 와 공저자들은 $n\to\infty$ 에서 경쟁비가 약 $0.745$ 임을 보였다[^5]. 문턱을 하나만 쓰면 $1-1/e\approx 0.632$ 를 얻는다.

이 값은 다음과 같이 나온다. 공통 분포가 연속이라 하고, $X$ 를 그 분포의 확률변수로 쓴다. 각 값이 문턱을 넘을 확률이 $1/n$ 이 되도록 $\Pr(X\ge T)=1/n$ 인 $T$ 를 잡고 $a=\mathbb E\lbrack X\thinspace\mathbf 1\lbrace X\ge T\rbrace\rbrack$ 로 쓴다. 규칙이 시각 $i$ 에 멈추려면 앞의 $i-1$ 개가 모두 문턱 아래여야 하므로 다음이 성립한다.

$$
\begin{aligned}
\mathbb E\lbrack X_{\tau_T}\rbrack
&=\sum_{i=1}^n(1-1/n)^{i-1}\thinspace a\cr
&=n\bigl(1-(1-1/n)^n\bigr)\thinspace a
\end{aligned}
$$

예언자 쪽은 앞 절의 $M\le T+\sum_i(X_i-T)^+$ 로 위에서 누른다.

$$
\begin{aligned}
\mathbb E\lbrack M\rbrack
&\le T+n\thinspace\mathbb E\lbrack(X-T)^+\rbrack\cr
&=n\bigl(T/n+\mathbb E\lbrack(X-T)^+\rbrack\bigr)=na
\end{aligned}
$$

마지막 등호는 $X\ge T$ 일 때 $X=T+(X-T)^+$ 이고 그 확률이 $1/n$ 인 것에서 나온다. 두 식을 나누면 비율이 $1-(1-1/n)^n$ 이상이고, 이 값은 $n$ 이 커지며 줄어 $1-1/e$ 로 간다.

## 무작위 순서

분포는 서로 달라도 되지만 도착 순서가 고르게 무작위이면 경쟁비가 적어도 $1-1/e$ 이다[^6]. 이 문제를 [예언자 비서 문제](prophet-secretary.md)라 한다. 순위만 관측하고 분포를 모르는 비서 문제(secretary problem)는 최적 정지 문서의 직관 절에서 다룬다.

# 활용

- [순차 가격 게시](sequential-posted-pricing.md). 판매자가 구매자에게 차례로 가격을 하나씩 제시하는 방식이다. [수입 동치 정리](revenue-equivalence-theorem.md)의 가상 가치(virtual value)에 예언자 부등식을 적용하면, 구매자마다 정한 가격을 게시하는 것만으로 Myerson 최적 경매 수입의 절반 이상을 얻는다[^7].
- [Matroid](matroids.md) 위의 선택. 원소가 하나씩 오고 고른 원소들이 독립집합을 이루어야 할 때, 원소마다 문턱을 다르게 두면 예언자가 고르는 독립집합의 기대 무게의 절반 이상을 얻는다[^2].
- 온라인 자원 배분. 광고 지면, 좌석, 대역폭처럼 요청이 차례로 오고 그 자리에서 수락을 정하는 문제에서, 문턱 규칙의 기대 수입을 모든 요청을 미리 아는 배분과 비교하는 기준으로 쓴다.

[^1]: U. Krengel, L. Sucheston, "On semiamarts, amarts, and processes with finite value", *Probability on Banach Spaces*, Advances in Probability and Related Topics 4 (1978), 197–266.

[^2]: R. Kleinberg, S. M. Weinberg, "Matroid prophet inequalities", *Proceedings of the 44th ACM Symposium on Theory of Computing* (2012), 123–136.

[^3]: E. Samuel-Cahn, "Comparison of threshold stop rules and maximum for independent nonnegative random variables", *Annals of Probability* 12 (1984), 1213–1216.

[^4]: T. P. Hill, R. P. Kertz, "Comparisons of stop rule and supremum expectations of i.i.d. random variables", *Annals of Probability* 10 (1982), 336–345.

[^5]: J. Correa, P. Foncea, R. Hoeksma, T. Oosterwijk, T. Vredeveld, "Posted price mechanisms for a random stream of customers", *Proceedings of the 2017 ACM Conference on Economics and Computation* (2017), 169–186.

[^6]: H. Esfandiari, M. T. Hajiaghayi, V. Liaghat, M. Monemizadeh, "Prophet secretary", *SIAM Journal on Discrete Mathematics* 31 (2017), 1685–1701.

[^7]: S. Chawla, J. D. Hartline, D. L. Malec, B. Sivan, "Multi-parameter mechanism design and sequential posted pricing", *Proceedings of the 42nd ACM Symposium on Theory of Computing* (2010), 311–320.

# 연관 문서

## 선수지식

- [최적 정지](optimal-stopping.md)

## 더 알아보기

- [예언자 비서 문제](prophet-secretary.md)
- [순차 가격 게시](sequential-posted-pricing.md)

#probability #optimization #algorithms
