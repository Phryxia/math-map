# Rosenthal 부등식

# 개요

**Rosenthal 부등식(Rosenthal inequality)** 은 평균이 $0$ 인 독립 확률변수들의 합의 높은 적률이, 분산의 합으로 정해지는 몫과 각 항의 높은 적률을 더한 몫 가운데 큰 쪽과 상수배 안에서 같다는 부등식이다. 보험사가 계약 $n$ 건의 손실을 더할 때, 대부분은 작은 손실이 고르게 쌓이지만 드물게 한 건이 매우 큰 손실을 낸다. 손실 합의 네제곱 평균처럼 큰 값에 민감한 양을 분산만으로 추정하면 이 드문 큰 손실을 놓친다. Rosenthal 부등식은 합의 $p$ 제곱 평균이 "정규분포처럼 고르게 쌓인 몫" 과 "한 항이 홀로 큰 몫" 두 가지로 설명됨을 보인다.

# 직관

독립인 $X_1,\dots,X_n$ 이 각각 확률 $1/(2m^2)$ 로 $m$, 같은 확률로 $-m$ 이고 나머지 확률로 $0$ 이라 한다. 평균은 $0$ 이고 분산은 $1$ 이다. 합 $S=X_1+\cdots+X_n$ 의 네제곱 평균을 전개하면, 홀수 거듭제곱이 든 항은 평균이 $0$ 이므로 다음만 남는다.

$$
\mathbb E\lbrack S^4\rbrack=\sum_i\mathbb E\lbrack X_i^4\rbrack+3\sum_{i\ne j}\mathbb E\lbrack X_i^2\rbrack\thinspace\mathbb E\lbrack X_j^2\rbrack=nm^2+3n(n-1)
$$

$m=1$ 이면 $X_i$ 는 $\pm 1$ 의 동전 부호이고 $\mathbb E\lbrack S^4\rbrack$ 은 약 $3n^2$ 이다. 이 값은 분산 $n$ 인 정규분포의 네제곱 평균 $3n^2$ 과 같다. $m^2$ 이 $n$ 보다 훨씬 크면 첫 항 $nm^2$ 이 지배한다. 이때는 $n$ 개 가운데 하나가 $\pm m$ 이 되는 드문 경우가 네제곱 평균을 정한다.

두 경우 모두 다음이 성립한다.

$$
\max\Big(\sum_i\mathbb E\lbrack X_i^4\rbrack,\ \Big(\sum_i\mathbb E\lbrack X_i^2\rbrack\Big)^2\Big)\le\mathbb E\lbrack S^4\rbrack\le 4\max\Big(\sum_i\mathbb E\lbrack X_i^4\rbrack,\ \Big(\sum_i\mathbb E\lbrack X_i^2\rbrack\Big)^2\Big)
$$

$\sigma_i^2=\mathbb E\lbrack X_i^2\rbrack$ 로 쓰면 $\sigma_i^4\le\mathbb E\lbrack X_i^4\rbrack$ 이다. 그래서 $(\sum_i\sigma_i^2)^2$ 을 전개한 $\sum_i\sigma_i^4+\sum_{i\ne j}\sigma_i^2\sigma_j^2$ 은 $\mathbb E\lbrack S^4\rbrack$ 이하이고, 왼쪽 부등식이 나온다. 오른쪽 부등식은 전개의 둘째 항이 $3(\sum_i\sigma_i^2)^2$ 이하인 데서 나온다. Rosenthal 부등식은 이 두 몫의 그림이 짝수가 아닌 지수를 포함한 모든 $p\ge 2$ 에서 성립함을 보인다.

# 정의

[확률변수](random-variables.md) $X$ 와 $p\ge 1$ 에 대해 $\Vert X\Vert_p=(\mathbb E\lvert X\rvert^p)^{1/p}$ 로 쓴다. $2\le p\lt\infty$ 이면 $p$ 에만 의존하는 상수 $C_p$ 가 존재해서, 평균이 $0$ 이고 $\Vert X_i\Vert_p\lt\infty$ 인 모든 독립 확률변수 $X_1,\dots,X_n$ 에 대해 다음이 성립한다[^1].

$$
\frac12 R_p\le\Big\Vert\sum_{i=1}^nX_i\Big\Vert_p\le C_pR_p,\qquad R_p=\max\Big(\Big(\sum_i\Vert X_i\Vert_p^p\Big)^{1/p},\ \Big(\sum_i\Vert X_i\Vert_2^2\Big)^{1/2}\Big)
$$

이 부등식을 **Rosenthal 부등식** 이라 한다. 직관 절은 $p=4$ 에서 $C_4=4^{1/4}$ 인 경우다.

# 성질

## 아래쪽 부등식

$p\ge 2$ 이므로 $\Vert S\Vert_p\ge\Vert S\Vert_2=(\sum_i\Vert X_i\Vert_2^2)^{1/2}$ 다.

다른 몫은 대칭화로 얻는다. $X_i'$ 를 $X_i$ 의 독립 복사본이라 하면 $\Vert S\Vert_p\ge\frac12\Vert S-S'\Vert_p$ 이고, $X_i-X_i'$ 는 대칭이므로 [Khintchine 부등식](khintchine-inequality.md)의 동전 부호를 곱해도 분포가 같다. $\lvert\sum_j\varepsilon_jy_j\rvert^p$ 의 부호에 대한 평균은 $p\ge 2$ 에서 $\sum_j\lvert y_j\rvert^p$ 이상이다. 그래서 다음이 성립한다.

$$
\Vert S-S'\Vert_p^p\ge\sum_i\Vert X_i-X_i'\Vert_p^p\ge\sum_i\Vert X_i\Vert_p^p
$$

둘째 부등식은 $X_i$ 를 고정하고 $X_i'$ 에 대해 평균을 내는 [Jensen 부등식](jensen-inequality.md)에서 나온다.

## 위쪽 부등식의 증명

대칭화와 Khintchine 부등식으로 $\Vert S\Vert_p$ 는 $\Vert(\sum_iX_i^2)^{1/2}\Vert_p$ 의 상수배로 막힌다. $Y_i=X_i^2$, $q=p/2\ge 1$ 로 두면 음이 아닌 독립 변수의 합 $T=\sum_iY_i$ 에 대해 다음을 보이면 된다.

$$
\mathbb E\lbrack T^q\rbrack\le c_q\Big(\sum_i\mathbb E\lbrack Y_i^q\rbrack+\Big(\sum_i\mathbb E\lbrack Y_i\rbrack\Big)^q\Big)
$$

$T^q=\sum_iY_iT^{q-1}$ 로 쓰고 $T=Y_i+T_{-i}$ 로 나눈다. 여기서 $T_{-i}$ 는 $Y_i$ 를 뺀 합이고 $Y_i$ 와 독립이다. 그러면 다음이 성립한다.

$$
\mathbb E\lbrack Y_iT^{q-1}\rbrack\le 2^{q-1}\Big(\mathbb E\lbrack Y_i^q\rbrack+\mathbb E\lbrack Y_i\rbrack\thinspace\mathbb E\lbrack T^{q-1}\rbrack\Big)
$$

[Hölder 부등식](holder-inequality.md)으로 $\mathbb E\lbrack T^{q-1}\rbrack\le(\mathbb E\lbrack T^q\rbrack)^{(q-1)/q}$ 이므로, $a=\mathbb E\lbrack T^q\rbrack$ 는 다음을 만족한다.

$$
a\le 2^{q-1}\Big(\sum_i\mathbb E\lbrack Y_i^q\rbrack+\Big(\sum_i\mathbb E\lbrack Y_i\rbrack\Big)a^{(q-1)/q}\Big)
$$

오른쪽 둘째 항이 지배하면 $a^{1/q}\le 2^q\sum_i\mathbb E\lbrack Y_i\rbrack$ 이고, 첫째 항이 지배하면 $a\le 2^q\sum_i\mathbb E\lbrack Y_i^q\rbrack$ 이다.

## 상수의 크기

가장 좋은 $C_p$ 는 $p\to\infty$ 에서 $p/\log p$ 의 상수배로 자란다[^2]. 정규분포의 $p$ 제곱 평균의 $p$ 제곱근은 $\sqrt p$ 꼴로 자라므로, 한 항이 홀로 큰 몫 쪽이 상수를 더 키운다.

## Martingale 판

$(M_n)$ 이 차분 $d_k$ 를 갖는 [martingale](martingales.md) 이고 $p\ge 2$ 이면 다음이 성립한다[^3].

$$
\Vert M_n\Vert_p\le C_p\Big(\Big\Vert\Big(\sum_k\mathbb E\lbrack d_k^2\mid\mathcal F_{k-1}\rbrack\Big)^{1/2}\Big\Vert_p+\Big\Vert\max_k\lvert d_k\rvert\Big\Vert_p\Big)
$$

[Burkholder–Davis–Gundy 부등식](burkholder-davis-gundy-inequality.md)은 $\Vert M_n\Vert_p$ 를 2차 변동 $(\sum_kd_k^2)^{1/2}$ 로 막는다. 이 판은 그 2차 변동을 조건부 분산의 합과 가장 큰 차분으로 다시 나눈 것이다. 차분이 독립이면 조건부 분산이 상수가 되어 Rosenthal 부등식이 된다.

# 활용

- $L^p$ 공간의 구조. Rosenthal 은 이 부등식으로 $2\lt p\lt\infty$ 에서 $L^p$ 의 평균 $0$ 인 독립 확률변수가 생성하는 닫힌 부분공간을 연구했고, 그 과정에서 $\ell^p$ 나 $\ell^2$ 와 동형이 아닌 [Banach 공간](banach-spaces.md) $X_p$ 를 만들었다[^1].
- 적률의 수렴. 같은 분포의 독립 변수에서 $\mathbb E\lvert X_1\rvert^p\lt\infty$ 이면 Rosenthal 부등식의 오른쪽을 $\sqrt n$ 으로 나눈 값이 $C_p\Vert X_1\Vert_p$ 이하이므로 $\Vert S_n/\sqrt n\Vert_p$ 가 $n$ 에 대해 유계다. 그래서 $\lvert S_n/\sqrt n\rvert^r$ ($r\lt p$) 이 [균등적분가능](uniform-integrability.md)하고, [중심극한정리](central-limit-theorem.md)의 분포수렴에서 $r$ 차 적률의 수렴이 따라온다.

[^1]: H. P. Rosenthal, On the subspaces of Lp (p > 2) spanned by sequences of independent random variables, Israel Journal of Mathematics 8 (1970), 273–303.
[^2]: W. B. Johnson, G. Schechtman, J. Zinn, Best constants in moment inequalities for linear combinations of independent and exchangeable random variables, The Annals of Probability 13 (1985), 234–253.
[^3]: D. L. Burkholder, Distribution function inequalities for martingales, The Annals of Probability 1 (1973), 19–42.

# 연관 문서

## 선수지식

- [Khintchine 부등식](khintchine-inequality.md)
- [Burkholder–Davis–Gundy 부등식](burkholder-davis-gundy-inequality.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #analysis #functional_analysis
