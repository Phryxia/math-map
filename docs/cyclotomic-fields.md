# 원분체

# 개요

**원분체(cyclotomic field)** 는 유리수에 복소평면의 단위원을 $n$ 등분하는 점 $e^{2\pi i/n}$ 을 더해 사칙연산으로 얻는 수 전체의 체다. 홀수인 소수 $p$ 가 $x^2+y^2$ 꼴인지는 $p$ 를 $4$ 로 나눈 나머지가 $1$ 인지로 정해지고, $x^2+y^2=(x+iy)(x-iy)$ 이므로 이것은 $p$ 가 $i=e^{2\pi i/4}$ 를 더한 수 체계에서 쪼개지는지와 같다. 원분체에서는 소수가 어떻게 쪼개지는지가 $p$ 를 $n$ 으로 나눈 나머지만으로 정해진다. 그래서 원분체는 소수를 나머지로 분류하는 문제를 체의 계산으로 다룬다.

# 직관

$\zeta_5=e^{2\pi i/5}$ 은 다음 다항식의 근이다.

$$
\Phi_5(x)=x^4+x^3+x^2+x+1
$$

이 다항식을 소수 $q$ 를 법으로 인수분해한다.

$q=11$ 이면 $\mathbb F_{11}^{\times}$ 이 위수 $10$ 인 순환군이라 위수 $5$ 인 원소 $3,4,5,9$ 가 있고, $\Phi_5\equiv(x-3)(x-4)(x-5)(x-9)$ 다. $q=2$ 이면 일차와 이차 인수가 없어 기약이고, $q=19$ 이면 이차식 둘의 곱이다. $q=5$ 이면 $x^5-1\equiv(x-1)^5$ 이므로 $\Phi_5\equiv(x-1)^4$ 이다.

이 모양은 $\Phi_5$ 의 근이 위수 $5$ 인 원소라는 데서 정해진다. 위수 $5$ 인 원소는 $5\mid q^f-1$ 인 가장 작은 $f$ 에 대해 $\mathbb F_{q^f}$ 에 처음 나타나므로 인수의 차수가 모두 $f$ 다. $11\equiv1$ 이면 $f=1$, $19\equiv4$ 이면 $f=2$, $2$ 는 $5$ 를 법으로 위수가 $4$ 라서 $f=4$ 다.

[대수적 수체](algebraic-number-fields.md)의 정수환에서 소수 $q$ 의 분해는 [최소다항식](minimal-polynomial.md)을 $q$ 를 법으로 인수분해한 모양과 같다. 그래서 $q$ 가 $\zeta_5$ 를 붙인 체에서 몇 개의 [소 아이디얼](prime-ideals.md)로 갈라지는지가 $q\bmod5$ 하나로 정해진다. $q=5$ 만은 한 소 아이디얼의 네제곱이 되어 분기한다.

# 정의

## 원분다항식

$n$ 번째 **원분다항식(cyclotomic polynomial)** 은 $1$ 의 원시 $n$ 제곱근을 모두 근으로 갖는 일계수 다항식이다. $\zeta_n=e^{2\pi i/n}$ 으로 쓰면

$$
\Phi_n(x)=\prod_{k\in(\mathbb Z/n\mathbb Z)^{\times}}\big(x-\zeta_n^{k}\big)
$$

이다. $\Phi_1=x-1$, $\Phi_2=x+1$, $\Phi_4=x^2+1$, $\Phi_6=x^2-x+1$ 이고 직관 절의 $\Phi_5=x^4+x^3+x^2+x+1$ 이다.

## 원분체

$\mathbb Q(\zeta_n)$ 을 $n$ 번째 **원분체(cyclotomic field)** 라 한다. $\mathbb Q(\zeta_4)=\mathbb Q(i)$ 이고, $\zeta_3=(-1+\sqrt{-3})/2$ 이므로 $\mathbb Q(\zeta_3)=\mathbb Q(\sqrt{-3})$ 이다. $n$ 이 홀수이면 $-\zeta_n$ 이 원시 $2n$ 제곱근이라 $\mathbb Q(\zeta_n)=\mathbb Q(\zeta_{2n})$ 이므로, 보통 $n\not\equiv2\pmod4$ 로 잡는다.

## 정칙 소수

홀수 소수 $p$ 가 $\mathbb Q(\zeta_p)$ 의 류수를 나누지 않으면 **정칙 소수(regular prime)** 라 한다. $\mathbb Q(\zeta_3)$ 의 류수는 $1$ 이므로 $3$ 은 정칙 소수다. $\mathbb Q(\zeta_{37})$ 의 류수는 $37$ 이므로 $37$ 은 정칙 소수가 아니고, 정칙이 아닌 가장 작은 소수다.

# 성질

## 정수 계수와 차수

$x^n-1=\prod_{d\mid n}\Phi_d(x)$ 다. $x^4-1=(x-1)(x+1)(x^2+1)=\Phi_1\Phi_2\Phi_4$ 가 그 예다. 이 식으로 $n$ 에 대해 귀납하면 $\Phi_n(x)\in\mathbb Z\lbrack x\rbrack$ 이고, 차수는 $\varphi(n)$ 이다.

## 기약성과 Galois 군

$\Phi_n$ 은 $\mathbb Q$ 위에서 기약이다[^1].

증명의 요지. $\zeta$ 를 원시 $n$ 제곱근, $f$ 를 그 최소다항식이라 하자. $f$ 는 $x^n-1$ 을 나누므로 정수 계수 일계수 다항식 $h$ 로 $x^n-1=f\thinspace h$ 라 쓸 수 있다. $p\nmid n$ 인 소수 $p$ 에서 $\zeta^p$ 도 $f$ 의 근임을 보이면 된다.

$\zeta^p$ 가 $f$ 의 근이 아니라고 하자. $\zeta^p$ 는 $x^n-1$ 의 근이므로 $h$ 의 근이다. 그러면 $\zeta$ 가 $h(x^p)$ 의 근이므로 $f$ 가 $h(x^p)$ 를 나눈다. 계수를 $p$ 로 나눈 나머지로 내린 다항식에 줄을 그어 쓰면, $\mathbb F_p$ 에서는 $a^p=a$ 이고 $(u+v)^p=u^p+v^p$ 이므로 다음이 성립한다.

$$
\bar h(x^p)=\bar h(x)^p
$$

따라서 $\bar f$ 가 $\bar h^p$ 를 나누고, $\bar f$ 와 $\bar h$ 가 공통근을 갖는다. 그 공통근은 $\bar f\thinspace\bar h=x^n-1$ 의 중근이다. 그런데 $x^n-1$ 의 도함수 $nx^{n-1}$ 은 $p\nmid n$ 이라 $\mathbb F_p$ 에서 $0$ 이 아니고, 그 유일한 근 $0$ 은 $x^n-1$ 의 근이 아니므로 중근이 없다. 모순이므로 $\zeta^p$ 는 $f$ 의 근이다.

$\gcd(k,n)=1$ 인 $k$ 는 $n$ 을 나누지 않는 소수들의 곱이므로, 이 단계를 되풀이하면 $\zeta^k$ 가 모두 $f$ 의 근이다. 그래서 $f$ 는 $\Phi_n$ 의 근을 전부 가지며 $f=\Phi_n$ 이다.

그래서 $\lbrack\mathbb Q(\zeta_n):\mathbb Q\rbrack=\varphi(n)$ 이고, $a\bmod n$ 을 $\sigma_a(\zeta_n)=\zeta_n^{a}$ 로 보내는 사상이 [Galois 이론](galois-theory.md)의 동형 $(\mathbb Z/n\mathbb Z)^{\times}\cong\mathrm{Gal}(\mathbb Q(\zeta_n)/\mathbb Q)$ 를 준다.

## 정수환과 판별식

$\mathbb Q(\zeta_n)$ 의 정수환은 $\mathbb Z\lbrack\zeta_n\rbrack$ 이다. 소수 $p$ 에서 $\mathbb Q(\zeta_p)$ 의 판별식은 $(-1)^{(p-1)/2}p^{p-2}$ 이고, $p$ 는 $(p)=(1-\zeta_p)^{p-1}$ 로 완전분기한다[^1].

## 분해법칙

소수 $p$ 가 $\mathbb Q(\zeta_n)$ 에서 쪼개지는 모양은 세 수로 적는다. 소 아이디얼 $g$ 개의 곱으로 갈라지고, 각 소 아이디얼이 $e$ 제곱으로 나타나며(분기 지수), 각 소 아이디얼의 잉여체가 $\mathbb F_{p^f}$ 이다(잉여 차수). 세 수는 $efg=\varphi(n)$ 을 만족한다.

$n=p^km$, $p\nmid m$ 이라 하자. $p$ 를 $m$ 으로 나눈 나머지가 $(\mathbb Z/m\mathbb Z)^{\times}$ 에서 갖는 위수를 $\mathrm{ord_m}(p)$ 로 쓰면 세 수는 다음과 같다.

$$
\begin{aligned}
e&=\varphi(p^k)\cr
f&=\mathrm{ord_m}(p)\cr
g&=\varphi(m)/f
\end{aligned}
$$

$p^k$ 부분은 완전분기로 $e$ 를 만들고, $m$ 부분은 직관 절의 인수분해처럼 $f$ 와 $g$ 를 만든다. $p\nmid n$ 이면 분기하지 않고 Frobenius 원소가 $\sigma_p$ 이며, $p$ 가 완전분해하는 것은 $p\equiv1\pmod n$ 인 것과 동치다. 직관 절의 $n=5$ 에서 $q=19$ 는 $k=0$, $m=5$ 이고 $19\equiv4$ 의 위수가 $2$ 라 $e=1$, $f=2$, $g=4/2=2$ 다. $q=5$ 는 $k=1$, $m=1$ 이라 $e=\varphi(5)=4$, $f=g=1$ 이다.

## 부분체

- $\mathbb Q(\zeta_n+\zeta_n^{-1})$ 는 $\mathbb Q(\zeta_n)$ 의 최대 실부분체이고 $n\ge3$ 에서 차수가 $\varphi(n)/2$ 다.
- 홀수 소수 $p$ 에서 $(\mathbb Z/p\mathbb Z)^{\times}$ 의 지수 $2$ 부분군이 하나뿐이므로 이차 부분체도 하나이고, 그것이 $p^{\ast}=(-1)^{(p-1)/2}p$ 에 대한 $\mathbb Q(\sqrt{p^{\ast}})$ 다. [Gauss 합](gauss-sums.md) $g$ 가 $g^2=p^{\ast}$ 를 만족해 $\sqrt{p^{\ast}}$ 를 $\zeta_p$ 의 다항식으로 준다. $p=5$ 이면 $p^{\ast}=5$ 이고, $5$ 를 법으로 제곱수인 $1,4$ 의 지수에 더하기, 제곱수가 아닌 $2,3$ 의 지수에 빼기를 붙인 합이 $\sqrt5$ 다.

## Kronecker–Weber 정리

Kronecker–Weber 정리(Kronecker–Weber theorem)는 $\mathbb Q$ 의 유한 아벨 확대가 모두 어떤 $\mathbb Q(\zeta_n)$ 에 포함된다는 정리다[^2].

$\mathbb Q(\sqrt d)$ 는 판별식을 $D$ 라 할 때 $\mathbb Q(\zeta_{\vert D\vert})$ 에 포함된다. $\mathbb Q(\sqrt2)\subseteq\mathbb Q(\zeta_8)$ 은 $\zeta_8+\zeta_8^{-1}=\sqrt2$ 에서 보인다.

## 정칙 소수와 Fermat 방정식

Kummer 는 정칙 소수 $p$ 에서 $x^p+y^p=z^p$ 이 $xyz\ne0$ 인 정수해를 갖지 않음을 증명했고, $p$ 가 정칙인 것이 $p$ 가 [Bernoulli 수](bernoulli-numbers.md) $B_2,B_4,\dots,B_{p-3}$ 의 분자를 하나도 나누지 않는 것과 동치임을 보였다.[^1] $37$ 은 $B_{32}$ 의 분자를 나눈다. 류군의 $p$ 부분을 Galois 군의 지표로 가른 고유공간 가운데 어느 것이 $0$ 이 아닌지는 [Herbrand–Ribet 정리](herbrand-ribet.md)가 Bernoulli 수의 합동으로 정한다.

# 활용

- [이차 상호법칙](quadratic-reciprocity.md): 홀수 소수 $q$ 가 $\mathbb Q(\sqrt{p^{\ast}})$ 에서 분해되는지는 $\left(\frac{p^{\ast}}{q}\right)$ 로도, 분해법칙의 $q\bmod p$ 로도 정해지고, 두 판정이 같다는 것이 상호법칙이다.
- [Chebotarev 밀도 정리](chebotarev.md): $\mathbb Q(\zeta_m)$ 에 적용하면 Frobenius 가 $p\bmod m$ 이므로 등차수열의 소수에 대한 Dirichlet 정리(Dirichlet's theorem on arithmetic progressions)가 된다.
- [유체론](class-field-theory.md): Kronecker–Weber 정리가 $\mathbb Q$ 위의 유체론이고, 원분체가 $\mathbb Q$ 의 광선류체다.
- [Iwasawa 주추측](iwasawa-main-conjecture.md): 원분 $\mathbb Z_p$ 확대 $\mathbb Q(\zeta_{p^\infty})$ 의 류군의 증가를 $p$ 진 $L$ 함수로 기술한다.
- 정다각형의 작도: 정 $n$ 각형은 $\varphi(n)$ 이 $2$ 의 거듭제곱일 때만 컴퍼스와 직선자로 작도된다.

[^1]: L. C. Washington, *Introduction to Cyclotomic Fields*, 2nd ed., Graduate Texts in Mathematics 83, Springer, 1997, 2장, 5장, 6장.
[^2]: J. Neukirch, *Algebraic Number Theory*, Grundlehren 322, Springer, 1999, 5장 1절.

# 연관 문서

## 선수지식

- [대수적 수체](algebraic-number-fields.md)

## 더 알아보기

- [유체론](class-field-theory.md)
- [Fermat 마지막 정리](fermats-last-theorem.md)
- [AKS 소수 판정법](aks-primality-test.md)
- [역 Galois 문제](inverse-galois-problem.md)
- [Mihăilescu 정리](mihailescu-theorem.md)

#number_theory #field_theory #algebra
