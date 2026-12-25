# Cauchy–Schwarz 부등식

# 개요

**Cauchy–Schwarz 부등식(Cauchy–Schwarz inequality)** 은 두 벡터의 내적이 두 길이의 곱보다 클 수 없다는 부등식이다. $(1,2)$ 와 $(3,4)$ 의 내적은 $1\cdot 3+2\cdot 4=11$ 이고 길이의 곱은 $\sqrt 5\cdot 5\approx 11.18$ 이어서, 거의 같은 방향인 두 벡터의 내적은 이 상한에 가깝다. 이 부등식은 내적을 길이의 곱으로 나눈 값이 $-1$ 과 $1$ 사이에 있게 해 두 벡터 사이의 각을 정의하고, 합과 적분의 크기를 위에서 잴 때 쓴다.

# 직관

평면에서 두 벡터의 점곱은 $\lVert u\rVert\lVert v\rVert\cos\theta$ 이므로 점곱을 노름의 곱으로 나누면 $-1$ 과 $1$ 사이의 값이 나온다. 개요의 $(1,2)$, $(3,4)$ 에서 이 값은 $11/(5\sqrt5)\approx 0.98$ 이고 끼인각의 코사인이다. [내적 공간](inner-product-spaces.md)에는 각도가 따로 정의되어 있지 않으므로, 각도를 이 비로 정의하려면 비가 그 범위에 들어간다는 것을 내적의 공리만으로 확인해야 한다.

확인에는 내적의 선형성과, 자기 자신과의 내적이 음이 아니라는 공리를 쓴다. [실수](real-numbers.md) $t$ 마다 $\lVert u-tv\rVert^2\ge 0$ 이고, 좌변을 내적의 선형성으로 펼치면 $t$ 의 다음 이차식이 된다.

$$
\lVert v\rVert^2t^2-2\langle u,v\rangle t+\lVert u\rVert^2
$$

이 이차식이 모든 실수에서 음이 아니므로 판별식이 $0$ 이하이고, 그것을 정리하면 $\langle u,v\rangle^2\le\lVert u\rVert^2\lVert v\rVert^2$ 이다. $t$ 는 $u$ 에서 빼는 $v$ 의 배수다. $\lVert u-tv\rVert^2$ 는 $t=\langle u,v\rangle/\lVert v\rVert^2$ 에서 가장 작고, 그 최솟값에 $\lVert v\rVert^2$ 를 곱하면 $\lVert u\rVert^2\lVert v\rVert^2-\langle u,v\rangle^2$ 이 된다. 이 논증은 실수 내적에서 $v\ne 0$ 일 때의 것이고, 복소 내적과 등호 조건은 성질 절의 사영 증명이 다룬다.

# 정의

내적 공간 $V$ 의 임의의 $u,v$ 에 대해 다음 부등식이 성립한다.

$$
\lvert\langle u,v\rangle\rvert\le\lVert u\rVert\thinspace\lVert v\rVert
$$

$v\ne 0$ 일 때 등호가 성립하는 것은 $u=\lambda v$ 인 스칼라 $\lambda$ 가 존재하는 것과 동치다.

$u=(1,2)$, $v=(3,4)$ 에서 좌변은 $11$, 우변은 $\sqrt5\cdot5$ 이고 $11^2=121\le125=(5\sqrt5)^2$ 이다. $u=(1,2)$, $v=(2,4)=2u$ 에서는 좌변이 $10$, 우변이 $\sqrt5\cdot\sqrt{20}=10$ 으로 등호가 성립한다. $\mathbb R^n$ 의 점곱에 적용하면 다음 부등식이 된다.

$$
\left(\sum a_ib_i\right)^2\le\left(\sum a_i^2\right)\left(\sum b_i^2\right)
$$

합은 모두 $i=1$ 부터 $n$ 까지 걸친다.

# 성질

## 사영에 의한 증명

$v\ne 0$ 이라 하고 $\lambda=\langle u,v\rangle/\lVert v\rVert^2$ 로 두면 $w=u-\lambda v$ 는 $v$ 와 직교한다. 노름의 정의와 직교성에서 다음 등식을 얻는다.

$$
\lVert u\rVert^2=\lVert w\rVert^2+\lvert\lambda\rvert^2\lVert v\rVert^2
=\lVert w\rVert^2+\frac{\lvert\langle u,v\rangle\rvert^2}{\lVert v\rVert^2}
$$

$\lVert w\rVert^2\ge 0$ 이므로 부등식이 나오고, 등호는 $w=0$, 곧 $u=\lambda v$ 일 때만 성립한다. 이 등식은 복소 내적에서도 그대로 쓰이므로 켤레대칭성을 따로 다루지 않아도 된다.

## 삼각부등식

이 부등식에서 노름의 삼각부등식이 나온다. 노름으로 정한 거리 $\lVert u-v\rVert$ 가 거리의 공리를 만족하려면 이 삼각부등식이 필요하다. 두 벡터의 합의 노름을 펼치면 교차항에 실수부가 나오고, 그 실수부가 절댓값을 넘지 않으므로 부등식을 적용할 수 있다.

$$
\lVert u+v\rVert^2=\lVert u\rVert^2+2\thinspace\mathrm{Re}\langle u,v\rangle+\lVert v\rVert^2
\le(\lVert u\rVert+\lVert v\rVert)^2
$$

## 특수 사례

| 내적 | 부등식 |
| --- | --- |
| 실수 $n$ 짝의 점곱 | $a_ib_i$ 들의 합의 제곱이 $a_i^2$ 들의 합과 $b_i^2$ 들의 합의 곱 이하 |
| 적분 내적 | $\left(\int_a^b fg\right)^2\le\int_a^b f^2\int_a^b g^2$ |
| 대각합 내적 | $\lvert\mathrm{tr}(A^\ast B)\rvert^2\le\mathrm{tr}(A^\ast A)\thinspace\mathrm{tr}(B^\ast B)$ |

지수 $p=q=2$ 인 [Hölder 부등식](holder-inequality.md)이 첫 두 줄과 같은 식을 준다. Hölder 부등식은 측도공간의 적분으로 진술되고 켤레지수 조건 $1/p+1/q=1$ 을 쓰므로, 내적이 없는 공간에서도 성립하는 더 넓은 정리다.

## 반정부호 내적에서도 성립함

양의 정부호성 대신 $\langle v,v\rangle\ge 0$ 만 가정해도 부등식은 성립한다. $\lVert v\rVert\ne 0$ 이면 위 사영 증명이 그대로 통한다. $\lVert v\rVert=0$ 이면 실수 $t$ 마다 $0\le\lVert u-tv\rVert^2=\lVert u\rVert^2-2t\thinspace\mathrm{Re}\langle u,v\rangle$ 이고, 이 일차식이 모든 $t$ 에서 음이 아니려면 $\mathrm{Re}\langle u,v\rangle=0$ 이어야 한다. $v$ 대신 $iv$ 로 같은 계산을 하면 허수부도 $0$ 이어서 $\langle u,v\rangle=0$ 이고, 부등식은 $0\le 0$ 이 된다.

이때 등호 조건은 선형종속성과 동치가 아니다. $\mathbb R^2$ 에서 $\langle u,v\rangle=u\_1v\_1$ 로 두면 반정부호 내적이고, $u=(0,1)$, $v=(1,0)$ 은 선형독립이지만 $\langle u,v\rangle=0$, $\lVert u\rVert=0$ 이라 양쪽이 모두 $0$ 이다.

# 활용

- 내적 공간에서 두 벡터가 이루는 각을 $\cos\theta=\langle u,v\rangle/(\lVert u\rVert\lVert v\rVert)$ 로 정의하는 근거다. 우변이 $-1$ 과 $1$ 사이에 있다는 것이 이 부등식이다.
- [Hilbert 공간](hilbert-spaces.md)에서 내적이 두 변수에 대해 연속임을 보이는 데 쓴다. $v$ 를 고정하면 이 부등식이 $u\mapsto\langle u,v\rangle$ 의 크기가 $\lVert v\rVert\lVert u\rVert$ 이하라는 것을 주어, 이 함수가 유계 선형범함수가 된다. 모든 유계 선형범함수가 이런 꼴이라는 것이 Riesz 표현정리(Riesz representation theorem)다.
- 확률변수의 [공분산](covariance.md)을 내적으로 보면 상관계수가 $-1$ 과 $1$ 사이에 있다는 것이 이 부등식이다. 분산이 유한한 두 [확률변수](random-variables.md)의 곱의 기댓값이 유한하다는 것도 같은 식에서 나온다.
- 행렬과 벡터의 곱의 크기. $Ax$ 의 각 성분은 $A$ 의 한 행과 $x$ 의 점곱이므로, 행마다 이 부등식을 써서 더하면 $\lVert Ax\rVert$ 가 $A$ 의 성분 제곱합의 제곱근과 $\lVert x\rVert$ 의 곱 이하다. [행렬 분해](matrix-factorizations.md)로 연립방정식을 풀 때 잔차 $Ax-b$ 로 오차를 위에서 재는 계산이 이런 꼴의 상한을 쓴다.

# 연관 문서

## 선수지식

- [내적 공간](inner-product-spaces.md)

## 더 알아보기

- [공분산](covariance.md)
- [Hilbert 부등식](hilbert-inequality.md)
- [Paley–Zygmund 부등식](paley-zygmund-inequality.md)
- [Samuelson 부등식](samuelson-inequality.md)
- [Nesbitt 부등식](nesbitt-inequality.md)

#linear_algebra #analysis #functional_analysis #probability
