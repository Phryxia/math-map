# Kronecker 보조정리

# 개요

**Kronecker 보조정리(Kronecker's lemma)** 는 수열 $y_1,y_2,\dots$ 의 각 항을 번호로 나눈 급수가 수렴하면, 처음 $n$ 항의 평균이 $0$ 으로 간다는 정리다. $y_k=(-1)^k\sqrt k$ 은 $-1, 1.41, -1.73, 2, \dots$ 처럼 크기가 커지면서 부호가 바뀌므로, 평균이 $0$ 으로 가는지 항을 보고 바로 알 수 없다. 이 보조정리는 $y_k/k=(-1)^k/\sqrt k$ 를 더한 급수가 수렴하는지만 확인해서 평균이 $0$ 으로 간다는 결론을 얻는다.

# 직관

$y_k=(-1)^k\sqrt k$ 의 평균을 직접 계산한다. 이웃한 두 항을 묶으면 $\sqrt{2j}-\sqrt{2j-1}$ 이고, 이 값은 $1/(\sqrt{2j}+\sqrt{2j-1})$ 이라 $1/(2\sqrt{2j})$ 쯤이다. 묶음 $m$ 개를 더하면 $\sqrt{2m}/2$ 쯤이므로, $n=2m$ 항의 합은 $\sqrt n/2$ 쯤이고 평균은 $1/(2\sqrt n)$ 쯤이다. 평균은 $0$ 으로 간다.

이 계산은 묶은 항의 크기를 손으로 잴 수 있어서 된다. 묶어서 정리되지 않는 수열에서는 다른 길이 필요하다. 항을 $y_k=k\cdot z_k$, $z_k=y_k/k$ 로 쓰면 평균은 다음과 같다.

$$
\frac{y_1+\cdots+y_n}{n}=\frac{1\cdot z_1+2\cdot z_2+\cdots+n\cdot z_n}{n}
$$

$z_k=(-1)^k/\sqrt k$ 는 크기가 줄며 부호가 바뀌므로 $z_k$ 를 더한 급수는 수렴한다. 우변은 $z_k$ 에 뒤로 갈수록 큰 가중치 $k/n$ 을 준 합이다. 급수가 수렴하면 $k$ 번째 뒤의 $z$ 를 모두 더한 꼬리가 작으므로, 이 가중합을 부분합으로 바꿔 쓰면 $0$ 으로 가는 차가 남는다. 그 계산이 성질 절의 증명이다.

# 정의

Kronecker 보조정리는 다음 정리다[^1]. 양수 수열 $(b_n)$ 이 단조증가하고 $b_n\to\infty$ 라 한다. 실수 수열 $(x_n)$ 에 대해 급수 $\sum x_n$ 이 수렴하면 다음이 성립한다.

$$
\lim_{n\to\infty}\frac{1}{b_n}\sum_{k=1}^{n}b_kx_k=0
$$

$b_n=n$, $x_k=y_k/k$ 로 두면 개요의 꼴, 곧 $\sum y_k/k$ 가 수렴하면 $y_k$ 의 평균이 $0$ 으로 간다는 진술이 된다. 직관 절의 예에서 $x_k=(-1)^k/\sqrt k$ 이고 결론의 합은 $(-1)^k\sqrt k$ 의 합이다.

# 성질

## 증명

$S_0=0$, $S_k=x_1+\cdots+x_k$ 로 두고 $S_k\to s$ 라 한다. $x_k=S_k-S_{k-1}$ 을 넣고 [Abel 합산 공식](abel-summation.md)으로 바꿔 쓰면 다음이 나온다.

$$
\frac{1}{b_n}\sum_{k=1}^{n}b_kx_k=S_n-\sum_{k=1}^{n-1}\frac{b_{k+1}-b_k}{b_n}\thinspace S_k
$$

우변 둘째 항은 $S_k$ 의 가중합이다. 가중치는 $0$ 이상이고 합은 $(b_n-b_1)/b_n\to 1$ 이며, $k$ 를 고정하면 $b_n\to\infty$ 이므로 $0$ 으로 간다. [Silverman–Toeplitz 정리](silverman-toeplitz-theorem.md)의 음이 아닌 행렬 판정에 따라 둘째 항은 $s$ 로 간다. 첫째 항도 $s$ 로 가므로 차는 $0$ 으로 간다.

## 역의 실패

평균이 $0$ 으로 가도 급수 $\sum y_k/k$ 는 발산할 수 있다. $y_k=1/\log(k+1)$ 이면 평균은 $0$ 으로 가지만, $\sum 1/(k\log(k+1))$ 은 적분판정에 따라 발산한다.

# 활용

- [큰 수의 법칙](law-of-large-numbers.md)의 강한 법칙. Kolmogorov 의 증명은 [Kolmogorov 세 급수 정리](kolmogorov-three-series.md)와 분산 판정으로 $\sum_k(X_k-\mu)/k$ 가 거의 확실하게 수렴함을 보이고, 이 보조정리를 $b_n=n$ 으로 써서 표본평균이 $\mu$ 로 감을 얻는다.
- [Martingale](martingales.md) 강한 법칙. 차분 $\xi_k$ 에 대해 $\sum\xi_k/k$ 를 martingale 로 보고 수렴 정리로 수렴을 얻은 뒤, 이 보조정리로 $\xi_k$ 의 평균이 $0$ 으로 감을 얻는다.

[^1]: 이름과 진술은 A. N. Shiryaev, *Probability*, 2nd ed., Springer, 1996, IV.3절의 보조정리 2 를 따른다.

# 연관 문서

## 선수지식

- [Silverman–Toeplitz 정리](silverman-toeplitz-theorem.md)

## 더 알아보기

아직 연결한 문서가 없다.

#analysis #probability
