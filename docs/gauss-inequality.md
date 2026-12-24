# Gauss 부등식

# 개요

**Gauss 부등식(Gauss's inequality)** 은 분포가 봉우리를 하나만 가질 때, 확률변수가 그 봉우리에서 $\lambda\tau$ 이상 떨어질 확률이 $4/(9\lambda^2)$ 이하라는 부등식이다. 여기서 $\tau$ 는 봉우리 둘레의 제곱평균 거리다. 공장에서 재는 부품 길이의 분포가 한가운데 한 봉우리를 이룬다는 것만 알 때, 길이가 봉우리에서 $2\tau$ 이상 벗어나는 부품의 비율을 묻는다고 하자. 분포의 모양을 전혀 모를 때 쓰는 [Chebyshev 부등식](chebyshev-inequality.md)은 $1/4$ 을 주지만, Gauss 부등식은 봉우리가 하나라는 사실만 더해 $1/9$ 을 준다. 증명은 봉우리가 하나인 분포를 균등분포들의 섞음으로 쓰고, 균등분포 하나에서 꼬리 확률을 이차식으로 누르는 것이다.

# 직관

봉우리가 원점에 있는 분포의 꼬리 확률이 가장 커지는 모양을 찾는다. Chebyshev 부등식의 등호는 확률을 몇 점에 몰아 둘 때 생기는데, 봉우리가 하나라는 조건은 이것을 막는다. 밀도가 원점에서 멀어질수록 줄어야 하므로, 먼 곳에 확률을 두려면 원점과 그곳 사이에도 적어도 같은 높이의 밀도를 깔아야 한다.

가장 단순한 모양은 $\lbrack -a,a\rbrack$ 의 균등분포다. 원점에서 $k$ 이상 떨어질 확률은 $1-k/a$ 이고 $\mathbb E\lbrack X^2\rbrack=a^2/3$ 이다. 같은 $\mathbb E\lbrack X^2\rbrack$ 에서 $k$ 이상 떨어질 확률을 크게 하려면 $a$ 를 키우고 그 대신 일부 확률을 원점에 남긴다. 확률 $p$ 로 $\lbrack -a,a\rbrack$ 에서 균등하게, $1-p$ 로 원점에 두면 꼬리 확률은 $p(1-k/a)$, $\mathbb E\lbrack X^2\rbrack$ 는 $pa^2/3$ 이다. $\mathbb E\lbrack X^2\rbrack$ 를 고정하고 $a$ 를 고르면 $a=3k/2$ 에서 꼬리 확률이 가장 크고, 그 값이 $4/(9\lambda^2)$ 이다.

# 정의

## 단봉 분포

밀도 $f$ 가 있는 확률변수 $X$ 가 어떤 점 $m$ 에 대해, $f$ 가 $(-\infty,m\rbrack$ 에서 줄지 않고 $\lbrack m,\infty)$ 에서 늘지 않으면 $X$ 의 분포를 **단봉 분포(unimodal distribution)** 라 하고 $m$ 을 **최빈값(mode)** 이라 한다. 정규분포는 평균에서, 지수분포는 $0$ 에서 봉우리를 이루는 단봉 분포다. $\lbrack -a,a\rbrack$ 의 균등분포는 구간 안의 어느 점을 최빈값으로 잡아도 단봉이다.

## 부등식

최빈값 $m$ 둘레의 제곱평균을 $\tau^2=\mathbb E\lbrack(X-m)^2\rbrack$ 로 둔다. 평균을 $\mu$, 표준편차를 $\sigma$ 라 하면 $\tau^2=\sigma^2+(\mu-m)^2$ 이다[^1]. 그러면 모든 $\lambda\gt 0$ 에서 다음이 성립하는 것이 Gauss 부등식이다[^1][^2].

$$
\Pr\bigl\lbrack\lvert X-m\rvert\ge\lambda\tau\bigr\rbrack\le\frac{4}{9\lambda^2}
$$

정규분포는 $m=\mu$, $\tau=\sigma$ 이고, 평균에서 $2\sigma$ 이상 떨어질 확률은 약 $0.0455$ 다. Gauss 부등식의 상한은 $1/9\approx 0.111$, Chebyshev 부등식의 상한은 $1/4$ 이다.

# 성질

## 균등분포들의 섞음

$m=0$ 으로 두고 $\lbrack 0,\infty)$ 쪽만 본다. $f$ 가 그쪽에서 미분가능하고 늘지 않으며 무한대에서 $0$ 으로 간다고 하면 다음과 같이 쓸 수 있다.

$$
f(x)=\int_x^\infty\bigl(-f'(z)\bigr)\thinspace dz=\int_0^\infty\frac{\mathbf 1\lbrack x\le z\rbrack}{z}\thinspace w(z)\thinspace dz,\qquad w(z)=-zf'(z)\ge 0
$$

$\mathbf 1\lbrack x\le z\rbrack/z$ 는 $\lbrack 0,z\rbrack$ 의 균등분포의 밀도이므로, $f$ 는 무게 $w$ 로 균등분포들을 섞은 것이다. 음의 쪽도 같으므로, $X$ 는 $\lbrack 0,1\rbrack$ 의 균등분포를 따르는 $U$ 와 그와 독립인 확률변수 $Z$ 의 곱 $UZ$ 와 같은 분포를 갖는다. 직관 절의 섞음은 $Z$ 가 $\pm a$ 와 $0$ 만 갖는 경우다.

이 꼴에서 두 양을 $Z$ 로 적는다.

$$
\Pr\bigl\lbrack\lvert X\rvert\ge k\bigr\rbrack=\mathbb E\Bigl\lbrack\Bigl(1-\frac{k}{\lvert Z\rvert}\Bigr)\_+\Bigr\rbrack,\qquad\tau^2=\mathbb E\lbrack U^2\rbrack\thinspace\mathbb E\lbrack Z^2\rbrack=\frac{\mathbb E\lbrack Z^2\rbrack}{3}
$$

$(t)\_+$ 는 $t$ 와 $0$ 가운데 큰 값이다. 첫 식은 $Z=z$ 일 때 $U\lvert z\rvert\ge k$ 일 확률이 $(1-k/\lvert z\rvert)\_+$ 라는 데서 나온다.

## 증명

$z\ge 0$ 에서 $g(z)=(1-k/z)\_+$ 를 $z^2$ 의 일차식으로 위에서 누르면, 양변의 기댓값을 취해 $\mathbb E\lbrack g(\lvert Z\rvert)\rbrack$ 를 $\mathbb E\lbrack Z^2\rbrack=3\tau^2$ 로 누를 수 있다.

$k\ge 2\tau/\sqrt3$ 이면 $g(z)\le 4z^2/(27k^2)$ 을 쓴다. $z\lt k$ 이면 왼쪽이 $0$ 이고, $z\ge k$ 이면 양변에 $27k^2z$ 를 곱한 뒤 정리한 식이 다음 인수분해로 $0$ 이상이다.

$$
4z^3-27k^2z+27k^3=(2z-3k)^2(z+3k)
$$

기댓값을 취하면 다음이 나온다. $k=\lambda\tau$ 로 두면 Gauss 부등식이다.

$$
\Pr\bigl\lbrack\lvert X\rvert\ge k\bigr\rbrack\le\frac{4\thinspace\mathbb E\lbrack Z^2\rbrack}{27k^2}=\frac{4\tau^2}{9k^2}
$$

등호는 $\lvert Z\rvert$ 가 $0$ 과 $3k/2$ 만 가질 때 성립하고, 직관 절의 섞음이 이것이다. $\lvert Z\rvert=3k/2$ 일 확률은 $4\tau^2/(3k^2)$ 이어야 하므로 이 값이 $1$ 이하인 $k\ge 2\tau/\sqrt3$ 에서만 등호가 가능하다.

$k\lt 2\tau/\sqrt3$ 이면 $z\_0=\sqrt3\thinspace\tau$ 에서 $g$ 에 접하는 이차식을 쓴다. $z\ge k$ 에서 다음 항등식의 오른쪽이 $0$ 이상이다.

$$
1-\frac{3k}{2z\_0}+\frac{kz^2}{2z\_0^3}-\Bigl(1-\frac kz\Bigr)=\frac{k\thinspace(z-z\_0)^2(z+2z\_0)}{2z\_0^3z}
$$

$z\_0\gt 3k/2$ 라 이차식의 상수항이 양수이므로 $z\lt k$ 에서도 이 이차식은 $g=0$ 이상이다. 기댓값을 취하고 $\mathbb E\lbrack Z^2\rbrack=z\_0^2$ 을 넣으면 다음이 나온다.

$$
\Pr\bigl\lbrack\lvert X\rvert\ge k\bigr\rbrack\le 1-\frac{k}{\sqrt3\thinspace\tau}
$$

이 상한은 $\lbrack -\sqrt3\tau,\sqrt3\tau\rbrack$ 의 균등분포에서 등호가 된다. $k=2\tau/\sqrt3$ 에서 두 상한은 모두 $1/3$ 이고, 그보다 작은 $k$ 에서 이 상한이 $4\tau^2/(9k^2)$ 보다 작다.

## Chebyshev 부등식과의 비교

최빈값과 평균이 같으면 $\tau=\sigma$ 이고, Gauss 부등식은 Chebyshev 부등식의 $1/\lambda^2$ 에 상수 $4/9$ 를 곱한 것이다. 최빈값과 평균이 다르면 $\tau\gt\sigma$ 라 상한이 그만큼 느슨해진다. Vysochanskij–Petunin 부등식은 같은 단봉 조건에서 평균으로부터 벗어나는 확률을 누른다[^1].

# 활용

- 측정값의 허용 범위. 분포의 모양은 모르지만 봉우리가 하나라고 볼 수 있는 측정에서, 봉우리에서 $3\tau$ 이상 벗어나는 비율이 $4/81\approx 4.9$ 퍼센트 이하임을 보장한다. Chebyshev 부등식으로는 $1/9\approx 11$ 퍼센트다.
- 신뢰구간의 너비. 정규분포를 가정하지 않고 단봉만 가정한 신뢰구간을 만들 때, 같은 신뢰수준에서 Chebyshev 부등식보다 $2/3$ 배 좁은 구간을 준다.

[^1]: Wikipedia, "Gauss's inequality", https://en.wikipedia.org/wiki/Gauss%27s_inequality
[^2]: E. W. Weisstein, "Gauss's Inequality", CRC Concise Encyclopedia of Mathematics, https://archive.lib.msu.edu/crcmath/math/math/g/g055.htm

# 연관 문서

## 선수지식

- [Chebyshev 부등식](chebyshev-inequality.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #statistics
