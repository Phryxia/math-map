# 유체론

# 개요

**유체론(class field theory)** 은 [수체](algebraic-number-fields.md) $K$ 의 아벨 확대를 $K$ 안의 산술 자료만으로 분류하는 이론이다. $x^2+1$ 이 홀수인 소수 $p$ 를 법으로 두 일차식으로 쪼개지는지는 $p$ 를 $4$ 로 나눈 나머지만으로 정해진다. 유체론은 이런 규칙을 모든 아벨 확대로 넓혀, 소수가 확대에서 어떻게 쪼개지는지를 $K$ 안의 합동조건으로 적는다.

# 직관

$x^2+1$ 을 소수 $p$ 를 법으로 보면 $p=5$ 에서는 $x^2+1\equiv(x-2)(x+2)$ 로 쪼개지고 $p=3$ 에서는 쪼개지지 않는다. $x^2+1$ 이 법 $p$ 에서 근을 갖는 것은 $-1$ 이 법 $p$ 에서 제곱수인 것이고, 홀수 소수에서 이것은 $p\equiv1\pmod4$ 와 같다. 근 $i$ 를 붙인 체 $\mathbb Q(i)$ 로 말하면, $p$ 가 $\mathbb Q(i)$ 에서 두 소 아이디얼로 갈라지는지가 $p$ 를 $4$ 로 나눈 나머지로 정해진다.

$i$ 는 $1$ 의 네제곱근이다. $1$ 의 $m$ 제곱근 $\zeta_m$ 을 붙인 [원분체](cyclotomic-fields.md) $\mathbb Q(\zeta_m)$ 에서도 같은 일이 일어난다. Galois 군은 $(\mathbb Z/m\mathbb Z)^\times$ 이고, $m$ 을 나누지 않는 소수 $p$ 에 대응하는 Frobenius 원소 $\mathrm{Frob_p}$ 가 $p\bmod m$ 이다.

$$
\begin{aligned}
\mathrm{Gal}(\mathbb Q(\zeta_m)/\mathbb Q)&\cong(\mathbb Z/m\mathbb Z)^\times\cr
\mathrm{Frob_p}&\longmapsto p\bmod m
\end{aligned}
$$

$p$ 가 완전분해하는 것은 Frobenius 가 항등원인 것, 곧 $p\equiv1\pmod m$ 인 것이다.

[이차 상호법칙](quadratic-reciprocity.md)도 이 꼴이다. 이차체 $\mathbb Q(\sqrt q)$ 는 원분체 $\mathbb Q(\zeta_{4q})$ 안에 있으므로, $p$ 가 $\mathbb Q(\sqrt q)$ 에서 갈라지는지가 $p$ 를 $4q$ 로 나눈 나머지로 정해진다.

유체론은 기저체가 일반 수체 $K$ 이고 확대가 아벨 확대일 때 같은 규칙이 성립한다고 말한다. 나머지의 자리에는 $K$ 의 [아이디얼](ideals-quotient-rings.md)을 합동조건으로 나눈 군이 오고, 그 군에서 Galois 군으로 가는 사상이 Frobenius 원소를 모은 것이다.

# 정의

## 모듈러스와 광선류군

$K$ 의 **모듈러스(modulus)** $\mathfrak m$ 은 형식적인 곱 $\mathfrak m=\mathfrak m_0\mathfrak m_\infty$ 다. $\mathfrak m_0$ 는 $\mathcal O_K$ 의 0 이 아닌 아이디얼, $\mathfrak m_\infty$ 는 $K$ 를 $\mathbb R$ 에 넣는 실매장들의 부분집합이다. $\mathbb Q$ 의 실매장은 하나뿐이고 $\infty$ 로 쓴다.

$\alpha\in K^\times$ 가 다음 두 조건을 만족하면 $\alpha\equiv1\ (\mathrm{mod}^\times\mathfrak m)$ 이라 쓴다.

- $\mathfrak m_0$ 를 $\mathfrak p^e$ 들의 곱으로 쓸 때, 각 $\mathfrak p$ 에서 $\alpha-1$ 이 $\mathfrak p$ 로 $e$ 번 이상 나누어진다.
- $\mathfrak m_\infty$ 의 각 실매장 $\sigma$ 에서 $\sigma(\alpha)\gt 0$ 이다.

$K=\mathbb Q$, $\mathfrak m=(4)\infty$ 이면 $5$ 와 $3/7$ 은 $\equiv1$ 이다. $3/5-1=-2/5$ 는 $2$ 로 한 번만 나누어지고 $-5$ 는 음수라서 둘은 $\equiv1$ 이 아니다. 이 조건으로 두 군을 정한다.

- $I_K^{\mathfrak m}$ 은 $\mathfrak m_0$ 와 서로소인 소 아이디얼들이 생성하는 분수 아이디얼군이다.
- $P_K^{\mathfrak m}$ 은 $\alpha\equiv1\ (\mathrm{mod}^\times\mathfrak m)$ 인 $\alpha$ 로 생성되는 주 아이디얼들의 군이다.

**광선류군(ray class group)** 은 그 몫이다.

$$
\mathrm{Cl_{\mathfrak m}}(K)=I_K^{\mathfrak m}/P_K^{\mathfrak m}
$$

언제나 유한군이고 $\mathfrak m=1$ 이면 류군 $\mathrm{Cl}(K)$ 다. 크기는 다음 [완전열](exact-sequences.md)이 결정한다. $\mathcal O_{K,\mathfrak m}^\times$ 는 $\equiv1\ (\mathrm{mod}^\times\mathfrak m)$ 인 단원들의 군이다.

$$
\begin{aligned}
1&\to\mathcal O_K^\times/\mathcal O_{K,\mathfrak m}^\times\cr
&\to(\mathcal O_K/\mathfrak m_0)^\times\times\lbrace\pm1\rbrace^{\mathfrak m_\infty}\cr
&\to\mathrm{Cl_{\mathfrak m}}(K)\to\mathrm{Cl}(K)\to1
\end{aligned}
$$

가운데 군은 $\mathfrak m_0$ 를 법으로 한 나머지와 각 실매장의 부호다. 단원은 주 아이디얼 $(1)$ 을 주므로 그만큼 나누고, 남은 부분이 류군 위에 얹힌다.

$K=\mathbb Q$ 이고 $\mathfrak m=(m)\infty$ 이면 $\mathrm{Cl}(\mathbb Q)=1$ 이다. $m$ 과 서로소인 분수 아이디얼은 양의 유리수 $a/b$ 하나로 유일하게 쓰이고, $P^{\mathfrak m}$ 은 $a\equiv b\pmod m$ 인 것들이다. 그래서 다음이 성립한다.

$$
\mathrm{Cl_{(m)\infty}}(\mathbb Q)\cong(\mathbb Z/m\mathbb Z)^\times
$$

## Artin 사상

$L/K$ 가 아벨 확대이고 $\mathfrak m$ 이 분기하는 모든 소수를 포함한다고 하자. $\mathfrak m$ 과 서로소인 소 아이디얼 $\mathfrak p$ 에 대해 $\mathrm{Frob_{\mathfrak p}}\in\mathrm{Gal}(L/K)$ 가 잘 정의되고, 곱셈적으로 확장해 다음 사상을 얻는다.

$$
\begin{aligned}
\psi_{L/K}\colon I_K^{\mathfrak m}&\to\mathrm{Gal}(L/K)\cr
\prod\mathfrak p_i^{a_i}&\mapsto\prod\mathrm{Frob_{\mathfrak p_i}}^{a_i}
\end{aligned}
$$

이것이 **Artin 사상(Artin map)** 이다. 직관 절의 $\mathbb Q(i)$ 에서 $\mathfrak m=(4)\infty$ 이면 $\psi((p))$ 는 $p\equiv1\pmod4$ 일 때 항등원, $p\equiv3\pmod4$ 일 때 복소켤레다.

$\mathrm{Frob_{\mathfrak p}}$ 를 정하려면 $\mathfrak p$ 위에 있는 $L$ 의 [소 아이디얼](prime-ideals.md)을 하나 골라야 하고, 다른 것을 고르면 Galois 군의 켤레원이 나온다. 일반적으로 $\mathrm{Frob_{\mathfrak p}}$ 는 원소가 아니라 켤레류다. $\mathrm{Gal}(L/K)$ 가 아벨이면 [켤레류](conjugacy-classes.md)가 원소 하나로 이루어져 $\mathrm{Frob_{\mathfrak p}}$ 가 $\mathfrak p$ 만의 함수가 된다. 그래서 아벨 확대에서만 $\psi_{L/K}$ 가 정의된다.

## 유체론의 세 정리

> Artin 상호법칙(Artin reciprocity law). $L/K$ 가 아벨 확대면, 분기 소수를 모두 포함하는 적당한 모듈러스 $\mathfrak m$ 이 있어 $\psi_{L/K}$ 가 전사이고 그 핵이 다음과 같다.
>
> $$
> \ker\psi_{L/K}=P_K^{\mathfrak m}\cdot N_{L/K}(I_L^{\mathfrak m})
> $$
>
> 따라서 $\mathrm{Cl_{\mathfrak m}}(K)$ 를 노름 $N_{L/K}(I_L^{\mathfrak m})$ 의 상으로 나눈 몫이 $\mathrm{Gal}(L/K)$ 와 동형이다.

핵이 $P_K^{\mathfrak m}$ 을 포함하므로 Artin 사상은 광선류군에서 나온 사상으로 볼 수 있다. 그런 $\mathfrak m$ 가운데 가장 작은 것이 $L/K$ 의 **도체(conductor)** $\mathfrak f_{L/K}$ 이고, $\mathfrak p\mid\mathfrak f_{L/K}$ 인 것과 $\mathfrak p$ 가 분기하는 것이 동치다. $\mathbb Q(i)/\mathbb Q$ 의 도체는 $(4)\infty$ 이다.

> 존재 정리(existence theorem). $\mathrm{Cl_{\mathfrak m}}(K)$ 의 임의의 부분군 $H$ 에 대해, $\ker\psi_{L/K}$ 가 $H$ 의 $I_K^{\mathfrak m}$ 으로의 역상과 일치하는 아벨 확대 $L/K$ 가 유일하게 존재한다.

> 대응의 성질. 두 대응은 서로 역이며 포함관계를 뒤집는다. $H_1\subseteq H_2$ 와 $L_1\supseteq L_2$ 가 동치이고, 부분군의 교집합이 확대의 합성에, 부분군의 곱이 확대의 교집합에 대응한다.

$H$ 가 자명군일 때 나오는 확대 $K_{\mathfrak m}$ 가 **광선유체(ray class field)** 다. 도체가 $\mathfrak m$ 을 나누는 아벨 확대를 모두 포함하며 $\mathrm{Gal}(K_{\mathfrak m}/K)\cong\mathrm{Cl_{\mathfrak m}}(K)$ 다.

## 이델류군을 쓴 서술

모듈러스를 하나씩 고르지 않으려면 모든 자리 $v$ 를 한꺼번에 다룬다. $K_v$ 는 $v$ 에서의 완비화, $\mathcal O_v^\times$ 는 그 단원군이다. 이델군은 다음 군이다.

$$
\mathbb A_K^\times=\Big\lbrace(x_v)\in\prod_v K_v^\times : \text{거의 모든 } v \text{ 에서 } x_v\in\mathcal O_v^\times\Big\rbrace
$$

대각으로 들어간 $K^\times$ 로 나눈 몫이 **이델류군(idele class group)** 이다.

$$
C_K=\mathbb A_K^\times/K^\times
$$

자세한 정의는 [아델](adeles.md)에 있다. $C_K$ 를 지수가 유한한 열린 부분군으로 나누면 광선류군이 나오므로 $C_K$ 는 모든 $\mathrm{Cl_{\mathfrak m}}(K)$ 를 동시에 담는다. 그래서 유체론은 다음 사상 하나로 적힌다.

$$
\psi_K\colon C_K\longrightarrow\mathrm{Gal}(K^{\mathrm{ab}}/K)
$$

$\psi_K$ 는 연속 전사이고, 지수가 유한한 열린 부분군과 유한 아벨 확대가 일대일 대응한다. $\psi_K$ 의 핵은 $C_K$ 의 단위원 연결성분이다.

[국소 유체론](local-class-field-theory.md)은 각 자리에서의 대응이다. $K_v$ 가 국소체면 다음 사상이 있다.

$$
\psi_v\colon K_v^\times\longrightarrow\mathrm{Gal}(K_v^{\mathrm{ab}}/K_v)
$$

단원군 $\mathcal O_v^\times$ 는 [관성군](ramification-groups.md)으로 가고, 소원 $\pi$ 는 Frobenius 로 간다. 대역 사상 $\psi_K$ 는 국소 사상들의 곱으로 만들어진다. 대각으로 들어간 $K^\times$ 위에서 이 곱이 항등원이 된다는 것이 상호법칙의 내용이다. 국소 쪽은 Lubin–Tate 형식군(Lubin–Tate formal group)으로 명시적으로 구성된다.

# 성질

## Hilbert 유체

$\mathfrak m=1$ 에 대응하는 확대 $H$ 를 **Hilbert 유체(Hilbert class field)** 라 한다. $K$ 의 류군의 크기인 류수를 $h_K$ 로 쓴다.

- $H/K$ 는 유한 자리와 무한 자리 모두에서 불분기인 최대 아벨 확대다.
- $\mathrm{Gal}(H/K)\cong\mathrm{Cl}(K)$ 이므로 $\lbrack H:K\rbrack=h_K$ 다.
- $\mathfrak p$ 가 $H$ 에서 완전분해할 조건은 $\psi(\mathfrak p)=1$, 곧 $\mathfrak p$ 가 주 아이디얼인 것이다.

마지막 항목은 아이디얼이 주 아이디얼인지를 묻는 질문을 소수가 어떤 체에서 완전분해하는지로 바꾼다. 후자는 $H$ 를 생성하는 다항식이 법 $\mathfrak p$ 에서 근을 갖는지로 판정된다.

$K$ 의 모든 아이디얼은 $H$ 로 올라가면 주 아이디얼이 된다. 이것이 주 아이디얼 정리(principal ideal theorem)다. $H$ 자신의 류군은 자명하지 않을 수 있어 $K\subset H\subset H_2\subset\cdots$ 로 유체탑을 쌓을 수 있다. Golod–Shafarevich 가 1964 년에 무한히 계속되는 예를 만들었다.

## Kronecker–Weber 정리

> $\mathbb Q$ 의 모든 유한 아벨 확대는 어떤 원분체 $\mathbb Q(\zeta_m)$ 안에 들어 있다.

$\mathbb Q$ 의 아벨 확대 $L$ 의 도체가 $(m)\infty$ 를 나누도록 $m$ 을 잡으면 $L$ 은 $(m)\infty$ 의 광선유체 안에 들어간다. 그 광선유체의 Galois 군은 $\mathrm{Cl_{(m)\infty}}(\mathbb Q)\cong(\mathbb Z/m\mathbb Z)^\times$ 이고, $\mathbb Q(\zeta_m)$ 이 같은 Galois 군과 같은 분해법칙을 가지므로 그 광선유체가 $\mathbb Q(\zeta_m)$ 이다.

이 정리를 일반 $K$ 로 옮기는 것이 Hilbert 의 12 번 문제다. $K^{\mathrm{ab}}$ 를 생성하는 해석적 함수를 찾는 문제이며, $K=\mathbb Q$ 에서는 $e^{2\pi ix}$ 가 답이다. 허수 이차체에서는 타원 모듈러 함수와 [타원곡선](elliptic-curves.md)의 복소곱셈 이론에서 답이 나온다. 그 밖의 수체에서는 그런 함수가 알려져 있지 않다[^1].

## 이차 상호법칙의 재증명

$p$ 가 홀수 소수이고 $p^\ast=(-1)^{(p-1)/2}p$ 라 하면 $\mathbb Q(\sqrt{p^\ast})$ 는 $\mathbb Q(\zeta_p)$ 의 유일한 이차 부분체다. $\mathrm{Gal}(\mathbb Q(\zeta_p)/\mathbb Q)\cong(\mathbb Z/p\mathbb Z)^\times$ 에서 지수 2 인 부분군, 곧 제곱잉여들의 군이 $\mathbb Q(\sqrt{p^\ast})$ 를 고정한다. $p$ 와 다른 홀수 소수 $q$ 에 대해 다음 네 조건이 동치다.

$$
\begin{aligned}
&\Big(\frac{p^\ast}q\Big)=1\cr
\iff&\ q \text{ 가 } \mathbb Q(\sqrt{p^\ast}) \text{ 에서 분해}\cr
\iff&\ \mathrm{Frob_q}=q\bmod p \text{ 가 } \mathbb Q(\sqrt{p^\ast}) \text{ 를 고정}\cr
\iff&\ q\bmod p \text{ 가 제곱잉여}\cr
\iff&\ \Big(\frac qp\Big)=1
\end{aligned}
$$

Legendre 기호의 곱셈성으로 왼쪽을 쪼개면 다음과 같다.

$$
\Big(\frac{p^\ast}q\Big)=\Big(\frac{-1}q\Big)^{(p-1)/2}\Big(\frac pq\Big)
$$

$\left(\frac{-1}q\right)=(-1)^{(q-1)/2}$ 를 넣으면 Gauss 의 공식이 된다. 두 Legendre 기호는 같은 원분체의 Galois 군을 서로 다른 방향에서 본 것이다.

## p=x²+ny² 의 판정

류수가 $1$ 이면 합동조건만으로 답이 나오지만, 류수가 $1$ 보다 크면 합동조건으로는 부족하고 그 부분을 Hilbert 유체가 채운다.

$K=\mathbb Q(\sqrt{-n})$ 이고 $p$ 가 $n$ 을 나누지 않는 홀수 소수이며 $\mathcal O_K=\mathbb Z\lbrack\sqrt{-n}\rbrack$ 이라 하자. $H$ 를 $K$ 의 Hilbert 유체라 하면 다음이 동치다.

$$
\begin{aligned}
&p=x^2+ny^2\cr
\iff&\ p\mathcal O_K=\mathfrak p\bar{\mathfrak p} \text{ 이고 } \mathfrak p \text{ 가 주 아이디얼}\cr
\iff&\ p \text{ 가 } H \text{ 에서 완전분해}
\end{aligned}
$$

첫 동치는 $\mathfrak p=(x+y\sqrt{-n})$ 의 노름이 $x^2+ny^2$ 이라는 데서 온다. $H$ 를 생성하는 다항식 $f$ 를 잡으면 마지막 조건은 두 판정이 된다. $\left(\frac{-n}p\right)=1$ 은 합동조건이고, $f$ 가 법 $p$ 에서 근을 갖는다는 조건이 류군이 자명하지 않을 때 더 필요한 정보다.

$n=5$ 에서 $\mathrm{Cl}(\mathbb Q(\sqrt{-5}))\cong\mathbb Z/2$ 이므로 $\lbrack H:K\rbrack=2$ 이고 $H=K(i)=\mathbb Q(i,\sqrt5)$ 다. $\mathbb Q(i,\sqrt5)/\mathbb Q$ 는 Galois 군이 $(\mathbb Z/2)^2$ 인 아벨 확대라서, 이 경우는 $p$ 의 완전분해가 합동조건 $p\equiv1,9\pmod{20}$ 으로 떨어진다.

| p mod 20 | 소수의 예 | x²+5y² | 2x²+2xy+3y² | H 에서 완전분해 |
|---|---|---|---|---|
| $1,\thickspace 9$ | 29, 41 | O | | O |
| $3,\thickspace 7$ | 3, 7, 23, 43, 47 | | O | |
| $11,13,17,19$ | 11, 13, 17, 19 | | | |

$x^2+5y^2$ 으로 표현되는 소수와 $H$ 에서 완전분해하는 소수가 같다. 두 [이차형식](quadratic-forms.md)이 류군의 두 류에 대응한다. $p\equiv11,13,17,19$ 이면 $p$ 가 $K$ 에서 분해하지 않아 어느 형식으로도 표현되지 않는다.

$\mathcal O_K$ 가 $\mathbb Z\lbrack\sqrt{-n}\rbrack$ 보다 크면 류군 대신 order $\mathbb Z\lbrack\sqrt{-n}\rbrack$ 의 환류군(ring class group)을 쓴다. 그러면 대응하는 체가 $\mathbb Q$ 위에서 아벨이 아닐 수 있다. $p=x^2+27y^2$ 의 판정은 $p\equiv1\pmod3$ 이고 $2$ 가 법 $p$ 에서 세제곱잉여라는 조건이다. 여기 관여하는 $\mathbb Q(\zeta_3,\sqrt[3]2)/\mathbb Q$ 는 Galois 군이 $S_3$ 이라 $\mathbb Q$ 위에서 합동조건으로 서술되지 않는다. $\mathbb Q(\zeta_3)$ 위에서는 아벨이라 유체론이 적용되므로, 상호법칙을 쓰려면 밑체를 올바로 골라야 한다.

## Chebotarev 밀도 정리

[Chebotarev 밀도 정리](chebotarev.md)는 유체론의 해석적 짝이다. $L/K$ 가 Galois 이고 $C\subseteq\mathrm{Gal}(L/K)$ 가 켤레류면 $\mathrm{Frob_{\mathfrak p}}=C$ 인 소 아이디얼의 밀도가 $\vert C\vert$ 를 $\lbrack L:K\rbrack$ 로 나눈 값이다.

아벨 확대에 적용하면 각 광선류에 속하는 소 아이디얼의 밀도가 모두 같다. $K=\mathbb Q$ 에서는 [Dirichlet L 함수](dirichlet-l-functions.md)로 증명하는 등차수열의 소수 정리가 된다. Frobenius 가 고르게 분포하므로, 충분히 많은 $\mathfrak p$ 에서 분해 양상이 같은 두 확대는 같다는 논증이 가능하다.

## 증명 구조

큰 줄기는 두 개의 부등식이다. 노름군 $N_{L/K}C_L$ 은 $C_L$ 의 원소의 노름들이 $C_K$ 안에서 이루는 부분군이다.

- 제1 부등식(first inequality). 순환 확대 $L/K$ 에서 $\lbrack C_K:N_{L/K}C_L\rbrack\ge\lbrack L:K\rbrack$ 이다. Herbrand 몫과 단원 계산을 쓰는 대수적 논증이다.
- 제2 부등식(second inequality). Galois 확대 $L/K$ 에서 $\lbrack C_K:N_{L/K}C_L\rbrack\le\lbrack L:K\rbrack$ 이다. 고전적 증명은 $\zeta_K(s)$ 와 $L$ 함수가 $s=1$ 에서 갖는 극을 비교하는 해석적 논증이다.

둘을 합치면 순환 확대에서 지수가 정확히 $\lbrack L:K\rbrack$ 이고, 남은 일은 그 몫이 Artin 사상으로 실현됨을 보이는 것이다. 현대적 서술은 이 과정을 [군 코호몰로지](group-cohomology.md)로 정리해 다음 동형으로 압축한다.

$$
H^2(\mathrm{Gal}(L/K),C_L)\cong\frac1{\lbrack L:K\rbrack}\mathbb Z\Big/\mathbb Z
$$

우변은 위수가 $\lbrack L:K\rbrack$ 인 순환군이다. 이 군의 표준 생성원과의 컵곱이 Artin 동형을 준다.

# 활용

## 비아벨 류체론

켤레류에서 수를 뽑는 방법은 [표현의 지표](group-representations.md)를 취하는 것이다. [Galois 표현](galois-representations.md) $\rho\colon\mathrm{Gal}(\bar K/K)\to\mathrm{GL_n}(\mathbb C)$ 에 대해 다음 $L$ 함수를 만든다. $N\mathfrak p$ 는 잉여체 $\mathcal O_K/\mathfrak p$ 의 원소 수다.

$$
L(s,\rho)=\prod_{\mathfrak p}\det\big(1-\rho(\mathrm{Frob_{\mathfrak p}})N\mathfrak p^{-s}\big)^{-1}
$$

$n=1$ 이면 Hecke $L$ 함수이고, 유체론은 이 $L$ 함수가 자기동형 $L$ 함수와 일치한다는 진술이 된다.

[Langlands 강령](langlands-program.md)은 $n\ge2$ 에서도 $n$ 차원 Galois 표현이 $\mathrm{GL_n}$ 의 자기동형 표현과 대응하고 $L$ 함수가 일치한다고 예측한다. $n=2$ 의 특별한 경우가 모듈러성 정리이며 [Fermat 마지막 정리](fermats-last-theorem.md)의 증명을 완성했다. 유체론은 이 그림에서 $\mathrm{GL_1}$ 의 경우다.

## 허수 이차체와 복소곱셈

$K$ 가 허수 이차체면 $K^{\mathrm{ab}}$ 를 타원 모듈러 함수의 값으로 명시할 수 있다. [j 불변량](j-invariant.md) $j(\mathcal O_K)$ 가 Hilbert 유체를 생성하고 그 [최소다항식](minimal-polynomial.md)의 차수가 류수다.

$h_K=1$ 이면 $j(\mathcal O_K)$ 가 유리정수여야 한다. $j$ 는 다음처럼 전개된다.

$$
j=q^{-1}+744+196884q+\cdots
$$

$K=\mathbb Q(\sqrt{-163})$ 이면 $q=-e^{-\pi\sqrt{163}}$ 이 극히 작다. 그래서 $q^{-1}=-e^{\pi\sqrt{163}}$ 이 정수 $j-744$ 와 거의 같아 $e^{\pi\sqrt{163}}$ 가 정수에 가까워진다.

CM(complex multiplication) 방법은 원하는 위수를 갖는 타원곡선을 [유한체](finite-fields.md) 위에 만들 때 쓴다. 적당한 허수 이차체의 Hilbert 유체 다항식을 계산해 그 근으로 $j$ 불변량을 얻으며, 곡선을 무작위로 뽑아 점 개수를 세는 것보다 빠르다. 특정 매장 차수를 갖는 곡선이 필요한 [쌍 기반 암호](pairing-based-cryptography.md)에서는 사실상 유일한 수단이다.

## 계산 정수론

Hilbert 유체를 계산하는 것은 류군을 계산하는 것과 같은 문제다. 허수 이차체에서는 축약 이차형식을 세는 방법이 쓰이고, 일반 수체에서는 아이디얼의 관계를 모아 선형대수로 풀어 류군과 단원군을 동시에 얻는다.

어떤 수가 노름인지를 묻는 질문에는 Hasse 노름 정리를 쓴다. 순환 확대 $L/K$ 에서 $a\in K^\times$ 가 대역적으로 노름인 것과 모든 자리에서 국소적으로 노름인 것이 동치라는 정리이며, 순환이 아니면 깨진다. 그 깨짐을 재는 것이 [Brauer 군](brauer-groups.md)이고, [Hasse 원리](hasse-principle.md)의 실패를 설명하는 Brauer–Manin 장애로 이어진다.

[^1]: R. P. Langlands, *Some contemporary problems with origins in the Jugendtraum*, Mathematical Developments Arising from Hilbert Problems, Proc. Sympos. Pure Math. **28** (1976), 401–418. 유리수체와 허수 이차체 밖에서 Hilbert 의 12 번 문제가 풀리지 않은 채임을 전제로 그 너머의 접근을 논한다.

# 연관 문서

## 선수지식

- [대수적 수체](algebraic-number-fields.md)
- [원분체](cyclotomic-fields.md)
- [이차 상호법칙](quadratic-reciprocity.md)

## 더 알아보기

- [Langlands 강령](langlands-program.md)
- [Chebotarev 밀도 정리](chebotarev.md)
- [국소 유체론](local-class-field-theory.md)
- [복소 곱셈](complex-multiplication.md)
- [Brauer 군](brauer-groups.md)

#number_theory #field_theory #group_theory #theorem
