# Burkholder–Davis–Gundy 부등식

# 개요

**Burkholder–Davis–Gundy 부등식(Burkholder–Davis–Gundy inequality)** 은 공정한 내기에서 손익이 가장 크게 벌어진 순간의 크기를 매 판 오간 금액의 제곱합으로 위아래에서 막는 부등식이다. 매 판 거는 금액을 그때까지의 결과를 보고 정하는 사람이 $n$ 판을 했다. 손익이 가장 크게 벌어진 순간을 알려면 경로 전체를 보아야 하지만, 매 판 오간 금액은 판마다 기록되어 있다. 이 부등식은 최대 손익의 $p$ 제곱의 평균이 오간 금액의 제곱합의 $p/2$ 제곱의 평균과 $p$ 에만 의존하는 상수배 안에서 같음을 보이므로, 최대 손익 대신 제곱합을 계산하면 된다.

# 직관

공정한 동전으로 매 판 $1$ 원을 따거나 잃는 걷기 $S_n$ 에서는 오간 금액의 제곱합이 언제나 $n$ 이다. $\mathbb E\lbrack S_n^2\rbrack=n$ 이고, [Martingale](martingales.md) 문서의 Doob 최대부등식은 $n$ 판 동안의 최대 손익의 제곱의 평균이 $4\mathbb E\lbrack S_n^2\rbrack=4n$ 이하라고 준다. 최대 손익의 제곱의 평균은 마지막 손익의 제곱의 평균 $n$ 이상이므로 둘 다 제곱합 $n$ 과 상수배 안에서 같다.

거는 금액을 바꾸면 사정이 달라진다. 첫 판에 $1$ 원을 걸고, 질 때마다 건 금액을 두 배로 올리고, 이기면 그만두는 사람을 $n$ 판까지 보고, $k$ 판 뒤의 손익을 $M_k$ 라 쓴다. $j$ 번째 판에서 처음 이기는 확률은 $2^{-j}$ 이고, 그 직전까지 $1, 2, 4, \dots, 2^{j-2}$ 원을 잃어 모두 $2^{j-1}-1$ 원을 잃었으며 이긴 뒤 손익은 $+1$ 이다. $n$ 판을 다 지는 확률은 $2^{-n}$ 이고 그때 손익은 $-(2^n-1)$ 이다.

마지막 손익의 절댓값의 평균은 $2(1-2^{-n})$ 으로 $2$ 를 넘지 않는다. 최대 손익은 $j\ge 2$ 번째 판에 이긴 경로에서 이기기 직전의 손실 $2^{j-1}-1$ 이고, 첫 판에 이긴 경로에서 $1$, 다 진 경로에서 $2^n-1$ 이다. 여기에 확률을 곱해 더하면 다음과 같이 $n$ 에 비례해 커진다.

$$\mathbb E\Bigl\lbrack\max_{k\le n}\lvert M_k\rvert\Bigr\rbrack=\frac{n+1}{2}$$

마지막 손익만 보아서는 최대 손익을 막을 수 없다. 오간 금액의 제곱합은 $j$ 번째 판에 이긴 경로에서 $1+4+\cdots+4^{j-1}=(4^j-1)/3$ 이고, 그 제곱근은 $2^j/\sqrt3$ 보다 조금 작다. 확률 $2^{-j}$ 를 곱해 더하면 제곱근의 평균은 $(n+1)/\sqrt3$ 보다 조금 작아 최대 손익의 평균과 같은 빠르기로 커진다. 이 부등식은 어떤 거는 방법에서도 이 두 양이 상수배 안에서 같다는 정리다.

# 정의

## 최대함수와 2차 변동

여과 $(\mathcal F_n)$ 에 대한 martingale $(M_n)\_{n\ge 0}$ 이 $M_0=0$ 을 만족한다고 하자. 증분을 $d_k=M_k-M_{k-1}$ 로 쓴다.

**최대함수(maximal function)** 는 시각 $n$ 까지 $\lvert M_k\rvert$ 의 최댓값이다.

$$M^\ast_n=\max_{0\le k\le n}\lvert M_k\rvert$$

**2차 변동(quadratic variation)** 은 증분의 제곱을 더한 값이다.

$$\lbrack M\rbrack_n=\sum_{k=1}^{n}d_k^2$$

$\lbrack M\rbrack_n^{1/2}$ 을 **제곱함수(square function)** 라고도 한다. [Doob 분해](doob-decomposition.md)의 예측 가능 2차 변동 $\langle M\rangle_n$ 은 $d_k^2$ 대신 그 조건부 기댓값 $\mathbb E\lbrack d_k^2\mid\mathcal F_{k-1}\rbrack$ 를 더한 것이고, $\lbrack M\rbrack_n$ 은 증분을 그대로 더한 것이다. 직관 절의 동전 걷기에서는 $\lbrack S\rbrack_n=\langle S\rangle_n=n$ 이고, 두 배 걸기에서는 $j$ 번째 판에 이긴 경로의 $\lbrack M\rbrack_n$ 이 $(4^j-1)/3$ 이다.

## 부등식

$1\le p\lt\infty$ 이면 $p$ 에만 의존하는 상수 $0\lt c_p\le C_p\lt\infty$ 가 존재해서, $M_0=0$ 인 모든 martingale 과 모든 $n$ 에 대해 다음이 성립한다[^1][^2].

$$c_p\thinspace\mathbb E\bigl\lbrack\lbrack M\rbrack_n^{p/2}\bigr\rbrack\thickspace\le\thickspace\mathbb E\bigl\lbrack(M^\ast_n)^p\bigr\rbrack\thickspace\le\thickspace C_p\thinspace\mathbb E\bigl\lbrack\lbrack M\rbrack_n^{p/2}\bigr\rbrack$$

$1\lt p\lt\infty$ 인 경우는 Burkholder 가, $p=1$ 인 경우는 Davis 가 증명했다. Burkholder, Davis, Gundy 는 $t^p$ 자리에 $\Phi(2t)\le c\thinspace\Phi(t)$ 를 만족하는 볼록 증가함수 $\Phi$ 를 넣은 꼴로 넓혔다[^3].

# 성질

## p = 2

$p=2$ 에서는 $c_2=1$, $C_2=4$ 다. 서로 다른 시각의 증분은 $\mathbb E\lbrack d_jd_k\rbrack=0$ 이므로 $\mathbb E\lbrack M_n^2\rbrack=\mathbb E\lbrack\lbrack M\rbrack_n\rbrack$ 이다. $M_n^2\le(M^\ast_n)^2$ 에서 아래쪽이, Doob 의 $L^2$ 최대부등식 $\mathbb E\lbrack(M^\ast_n)^2\rbrack\le 4\mathbb E\lbrack M_n^2\rbrack$ 에서 위쪽이 나온다.

## 1 보다 큰 p

각 $k$ 에서 $\lvert H_k\rvert\le 1$ 이고 $H_k$ 가 $\mathcal F_{k-1}$ 가측이면, 변환 $(H\cdot M)\_n=\sum_{k\le n}H_kd_k$ 에 대해 다음이 성립한다[^4].

$$\Vert(H\cdot M)\_n\Vert_p\le(p^\ast-1)\Vert M_n\Vert_p,\qquad p^\ast=\max\Bigl(p,\frac{p}{p-1}\Bigr)$$

상수 $p^\ast-1$ 은 더 줄일 수 없고, 증명은 [Burkholder 함수](burkholder-function.md)로 한다. 고정된 부호열 $\varepsilon_k\in\lbrace -1,1\rbrace$ 은 $H_k$ 의 조건을 만족하므로 $\Vert\sum_k\varepsilon_kd_k\Vert_p$ 와 $\Vert M_n\Vert_p$ 는 서로의 $p^\ast-1$ 배 이하다. 부호를 동전으로 고르고 그 평균을 취하면 [Khintchine 부등식](khintchine-inequality.md)이 $\sum_k\varepsilon_kd_k$ 의 $p$ 제곱 평균을 $\lbrack M\rbrack_n^{p/2}$ 와 상수배 안에서 같게 만든다. 남은 것은 $\Vert M_n\Vert_p$ 와 $\Vert M^\ast_n\Vert_p$ 의 비교이고, Doob 의 $L^p$ 최대부등식이 준다.

## p = 1

직관 절의 두 배 걸기에서 보듯 $\mathbb E\lvert M_n\rvert$ 는 $\mathbb E\lbrack M^\ast_n\rbrack$ 를 막지 못하므로 위 증명은 $p=1$ 에서 쓸 수 없다. Davis 는 증분을 둘로 나누었다[^2]. 지금까지의 최대 증분 $d^\ast_{k-1}=\max_{j\lt k}\lvert d_j\rvert$ 의 두 배를 넘는 증분은 나올 때마다 최대 증분을 두 배 넘게 키운다. 그래서 이런 증분의 절댓값을 다 더해도 $2d^\ast_n$ 이하이고, $d^\ast_n$ 은 $M^\ast_n$ 의 두 배와 $\lbrack M\rbrack_n^{1/2}$ 둘 다로 막힌다. 나머지 증분은 이전 증분으로 크기가 막혀 있어 $p=2$ 의 논법과 정지시간으로 다룬다. 이 분해를 **Davis 분해(Davis decomposition)** 라 한다.

## 정지시간

정지시간 $\tau$ 에 대해 멈춘 과정 $M_{n\wedge\tau}$ 도 martingale 이므로 부등식을 그대로 적용하고 $n\to\infty$ 로 보내면 다음을 얻는다.

$$c_p\thinspace\mathbb E\bigl\lbrack\lbrack M\rbrack_\tau^{p/2}\bigr\rbrack\le\mathbb E\Bigl\lbrack\sup_{k\le\tau}\lvert M_k\rvert^p\Bigr\rbrack\le C_p\thinspace\mathbb E\bigl\lbrack\lbrack M\rbrack_\tau^{p/2}\bigr\rbrack$$

동전 걷기에서는 $\lbrack S\rbrack_\tau=\tau$ 이므로 $\mathbb E\lbrack\sup_{k\le\tau}\lvert S_k\rvert\rbrack$ 가 $\mathbb E\sqrt\tau$ 와 상수배 안에서 같다. [Wald 항등식](wald-identity.md)의 둘째 항등식 $\mathbb E\lbrack S_\tau^2\rbrack=\mathbb E\tau$ 는 $p=2$ 절의 등식 $\mathbb E\lbrack M_n^2\rbrack=\mathbb E\lbrack\lbrack M\rbrack_n\rbrack$ 을 정지시간에서 쓴 것이다.

## 연속시간

경로가 연속인 국소 martingale $(M_t)$ 이 $M_0=0$ 이면 $0\lt p\lt\infty$ 전체에서 같은 꼴의 부등식이 [Doob–Meyer 분해](doob-meyer-decomposition.md)로 정의되는 2차 변동 $\langle M\rangle_T$ 로 성립한다[^3].

$$c_p\thinspace\mathbb E\bigl\lbrack\langle M\rangle_T^{p/2}\bigr\rbrack\le\mathbb E\Bigl\lbrack\sup_{t\le T}\lvert M_t\rvert^p\Bigr\rbrack\le C_p\thinspace\mathbb E\bigl\lbrack\langle M\rangle_T^{p/2}\bigr\rbrack$$

[Brown 운동](brownian-motion.md)은 $\langle B\rangle_T=T$ 이므로 $\mathbb E\lbrack\sup_{t\le T}\lvert B_t\rvert^p\rbrack$ 가 $T^{p/2}$ 와 상수배 안에서 같다.

# 활용

- [Itô 적분](ito-integral.md). $\int_0^t H_s\thinspace dB_s$ 의 2차 변동이 $\int_0^t H_s^2\thinspace ds$ 이므로 적분의 최댓값의 $p$ 제곱 평균이 $\mathbb E\lbrack(\int_0^T H_s^2\thinspace ds)^{p/2}\rbrack$ 의 상수배 이하다.
- [확률미분방정식](stochastic-differential-equations.md). 해의 존재와 유일성 증명에서 Picard 반복의 차이의 최댓값을 위 Itô 적분의 추정으로 누르고, 해의 $p$ 차 적률의 유계성을 같은 추정과 [Grönwall 부등식](gronwall-inequality.md)으로 얻는다.
- [Littlewood–Paley 이론](littlewood-paley.md). 이진 구간의 조건부 기댓값 $\mathbb E\lbrack f\mid\mathcal F_n\rbrack$ 은 martingale 이고 그 증분이 Haar 함수 성분이다. $1\lt p\lt\infty$ 의 부등식에서 Haar 계(Haar system)가 $L^p\lbrack 0,1\rbrack$ 의 무조건 기저(unconditional basis)라는 것과 이진 제곱함수의 $L^p$ 추정이 나온다.
- [무작위 걷기](random-walks.md). 정지시간 절의 추정으로 걷기가 구간 $\lbrack -a,a\rbrack$ 를 벗어날 때까지의 시간 $\tau$ 에 대해 $\mathbb E\sqrt\tau$ 가 $a$ 와 상수배 안에서 같다.

[^1]: D. L. Burkholder, Martingale transforms, Annals of Mathematical Statistics 37 (1966), 1494–1504.
[^2]: B. Davis, On the integrability of the martingale square function, Israel Journal of Mathematics 8 (1970), 187–190.
[^3]: D. L. Burkholder, B. J. Davis, R. F. Gundy, Integral inequalities for convex functions of operators on martingales, Proceedings of the Sixth Berkeley Symposium on Mathematical Statistics and Probability, Vol. 2 (1972), 223–240.
[^4]: D. L. Burkholder, Boundary value problems and sharp inequalities for martingale transforms, Annals of Probability 12 (1984), 647–702.

# 연관 문서

## 선수지식

- [Doob 분해](doob-decomposition.md)

## 더 알아보기

- [Burkholder 함수](burkholder-function.md)
- [Rosenthal 부등식](rosenthal-inequality.md)

#probability #measure_theory #analysis
