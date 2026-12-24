# Thue 보조정리

# 개요

**Thue 보조정리(Thue's lemma)** 는 $n\gt 1$ 이고 $a$ 가 $n$ 과 서로소이면, 절댓값이 $\sqrt n$ 이하이고 $0$ 이 아닌 정수 $x,y$ 가 있어 $y\equiv ax\pmod n$ 이 된다는 정리다. 법 $n$ 의 나머지 $a$ 는 $0$ 부터 $n-1$ 까지 아무 값이나 될 수 있지만, 이 보조정리에 따르면 언제나 분자와 분모가 $\sqrt n$ 이하인 분수 $y/x$ 로 적힌다[^1]. 소수 $p$ 가 두 제곱수의 합인지 물을 때 $x^2\equiv -1$ 인 큰 나머지 하나를 작은 $x,y$ 로 바꿔 $p=x^2+y^2$ 을 얻는다.

# 직관

법 $13$ 에서 $5^2=25\equiv -1$ 이다. $a=5$ 를 작은 수의 비로 적고 싶다. $\sqrt{13}\approx 3.6$ 이므로 $\lvert x\rvert,\lvert y\rvert\le 3$ 에서 $y\equiv 5x$ 를 찾는다. $x=1$ 이면 $5$, $x=2$ 이면 $10\equiv -3$ 이므로 $(x,y)=(2,-3)$ 이 된다.

이 짝은 $y^2\equiv 25x^2\equiv -x^2$ 을 만족하므로 $13$ 이 $x^2+y^2=4+9=13$ 을 나눈다. 두 수가 작아 $x^2+y^2$ 이 $13$ 의 두 배보다 작으니, $13$ 으로 나누어지는 양수는 $13$ 자신뿐이다. 그래서 $13=2^2+3^2$ 이다.

짝이 언제나 있는 이유는 비둘기집이다. $u-av$ 꼴의 값을 작은 $u,v$ 로 $n$ 개보다 많이 만들면 두 값이 법 $n$ 으로 겹치고, 그 차가 원하는 짝이다.

# 정의

정수 $n\gt 1$ 과 $\gcd(a,n)=1$ 인 정수 $a$ 에 대해, 다음을 만족하는 정수 짝 $(x,y)$ 를 이 문서에서는 $a$ 의 작은 짝이라 부른다.

$$
y\equiv ax\pmod n,\qquad 0\lt\lvert x\rvert\le\sqrt n,\qquad 0\lt\lvert y\rvert\le\sqrt n
$$

직관 절의 $(2,-3)$ 은 $n=13$, $a=5$ 의 작은 짝이다. $2\cdot 5=10\equiv -3$ 이고 $2$ 와 $3$ 이 모두 $\sqrt{13}$ 이하다.

# 성질

## 보조정리

$n\gt 1$ 이고 $\gcd(a,n)=1$ 이면 $a$ 의 작은 짝이 있다[^1].

증명. $k=\lfloor\sqrt n\rfloor$ 로 두면 $k+1\gt\sqrt n$ 이므로 $(k+1)^2\gt n$ 이다. $0\le u,v\le k$ 인 짝 $(u,v)$ 는 $(k+1)^2$ 개이고 법 $n$ 의 나머지는 $n$ 개이므로, [비둘기집 원리](pigeonhole-principle.md)에 따라 서로 다른 두 짝이 같은 나머지 $u-av$ 를 준다.

$$
u_1-av_1\equiv u_2-av_2\pmod n
$$

$x=v_1-v_2$, $y=u_1-u_2$ 로 두면 $y\equiv ax$ 이고 $\lvert x\rvert,\lvert y\rvert\le k\le\sqrt n$ 이다. 두 짝이 다르므로 $x,y$ 가 함께 $0$ 은 아니다.

$x=0$ 이면 $y\equiv 0$ 인데 $\lvert y\rvert\le\sqrt n\lt n$ 이라 $y=0$ 이 되어 모순이다. $y=0$ 이면 $ax\equiv 0$ 이고 $a$ 가 $n$ 과 서로소이므로 $x\equiv 0$, 같은 이유로 $x=0$ 이 되어 모순이다. 따라서 $x,y$ 가 모두 $0$ 이 아니다.

## 두 제곱수 정리

$p\equiv 1\pmod 4$ 인 소수 $p$ 는 두 제곱수의 합이다[^1].

[Wilson 정리](wilson-theorem.md) 문서의 계산으로 $a=((p-1)/2)!$ 이 $a^2\equiv -1\pmod p$ 를 만족한다. $a$ 의 작은 짝 $(x,y)$ 를 잡으면 $y^2\equiv a^2x^2\equiv -x^2$ 이므로 $p\mid x^2+y^2$ 이다. $p$ 는 제곱수가 아니라 $\lvert x\rvert,\lvert y\rvert\lt\sqrt p$ 이고, 그래서 다음이 성립한다.

$$
0\lt x^2+y^2\lt 2p
$$

이 범위에서 $p$ 의 배수는 $p$ 하나이므로 $p=x^2+y^2$ 이다.

## 같은 방법의 다른 이차 형식

같은 계산은 계수를 바꾼 형식에도 쓰인다. 소수 $p$ 에서 $a^2\equiv -2\pmod p$ 인 $a$ 가 있으면 작은 짝 $(x,y)$ 로 $p\mid y^2+2x^2$ 이고 $0\lt y^2+2x^2\lt 3p$ 이다. 배수 $p$ 와 $2p$ 가 남는데, $y^2+2x^2=2p$ 이면 $y$ 가 짝수라 $y=2y'$ 으로 두어 $p=x^2+2y'^2$ 을 얻는다. 어느 쪽이든 $p$ 가 $x^2+2y^2$ 꼴이다. $p=11$ 에서 $3^2=9\equiv -2$ 이고 $11=3^2+2\cdot 1^2$ 이다.

# 활용

- 유리수 복원. 법 $n$ 의 나머지만 알고 원래의 분수 $y/x$ 를 찾는 계산에서, 분자와 분모가 $\sqrt{n/2}$ 보다 작으면 그런 분수는 하나뿐이다[^1]. 법 $n$ 에서 계산한 뒤 답을 유리수로 되돌리는 알고리즘이 이 유일성에 기댄다.
- 격자 논법과의 비교. [격자](lattices.md) 문서는 같은 두 제곱수 정리를 Minkowski 정리로 증명한다. 비둘기집으로 짝을 찾는 이 보조정리는 그 증명에서 볼록체의 넓이를 세는 대신 정수 짝의 개수를 세는 꼴이다.

[^1]: Wikipedia, Thue's lemma, https://en.wikipedia.org/wiki/Thue%27s_lemma

# 연관 문서

## 선수지식

- [정수의 합동](modular-arithmetic.md)
- [비둘기집 원리](pigeonhole-principle.md)

## 더 알아보기

아직 연결한 문서가 없다.

#number_theory #combinatorics #theorem
