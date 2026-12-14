# Chebotarev 밀도 정리

# 개요

**Chebotarev 밀도 정리(Chebotarev density theorem)** 는 Galois 확대 $L/K$ 에서 Frobenius [켤레류](conjugacy-classes.md)가 균등하게 분포한다는 정리다. $x^2+1$ 을 소수 $p$ 를 법으로 인수분해하면 $p=5$ 에서는 두 일차식으로 쪼개지고 $p=7$ 에서는 쪼개지지 않는데, 소수 전체에서 쪼개지는 것의 비율을 묻는 문제가 있다. Chebotarev 밀도 정리는 이런 비율이 Galois 군에서 해당 원소들이 차지하는 비율과 같다는 것을 보여, 여기서는 $1/2$ 이라고 답한다.

# 직관

$x^2+1$ 을 법 $p$ 로 인수분해해 본다. $p=5$ 에서는 $x^2+1\equiv(x-2)(x+2)$ 이고 $p=7$ 에서는 기약이다. 갈림의 기준은 $-1$ 이 법 $p$ 의 제곱인지이고, 그 조건은 $p\equiv1\pmod 4$ 다. 소수가 법 $4$ 의 두 기약잉여류에 절반씩 들어가므로 두 양상의 비율은 각각 $1/2$ 이다.

$x^3-x-1$ 은 법 $p$ 로 세 양상을 갖고, 그 갈림은 합동 하나로 정해지지 않는다. 법 $p$ 의 거듭제곱 $x\mapsto x^p$ 가 세 근을 치환하고 그 사이클형이 양상을 정한다. 세 근의 치환이 이루는 $S_3$ 에서 켤레류의 크기는 $1$, $3$, $2$ 이고, 세 양상의 비율 $1/6$, $1/2$, $1/3$ 이 그 크기를 $6$ 으로 나눈 값이다.

소수를 법 $p$ 의 분해 양상에 따라 나누면, 각 양상의 비율이 대응하는 치환들이 Galois 군에서 차지하는 비율과 같다. 이것이 Chebotarev 밀도 정리다.

# 정의

## Frobenius 켤레류

$L/K$ 가 유한 Galois 확대이고 $\mathfrak p$ 가 $K$ 의 소 [아이디얼](ideals-quotient-rings.md)로 $L/K$ 에서 분기하지 않는다고 하자. $\mathfrak P\mid\mathfrak p$ 에 대해 모든 정수 $x$ 에서 다음 합동을 만족하는 원소가 $\mathrm{Gal}(L/K)$ 안에 유일하게 있고, 이를 $\mathrm{Frob_{\mathfrak P}}$ 라 쓴다.

$$
\mathrm{Frob_{\mathfrak P}}(x)\equiv x^{N\mathfrak p}\pmod{\mathfrak P}
$$

$\mathfrak P$ 를 $g\mathfrak P$ 로 바꾸면

$$
\mathrm{Frob_{g\mathfrak P}}=g\thinspace\mathrm{Frob_{\mathfrak P}}\thinspace g^{-1}
$$

이므로 $\mathfrak p$ 위의 $\mathfrak P$ 를 모두 모으면 켤레류 하나가 된다. 이를 **Frobenius 켤레류(Frobenius conjugacy class)** 라 하고 $\mathrm{Frob_{\mathfrak p}}$ 로 쓴다. 문헌에서는 Artin 기호라는 분수 꼴 기호로도 쓴다.

$K=\mathbb Q$, $L=\mathbb Q(i)$ 이면 $\mathrm{Gal}(L/\mathbb Q)=\lbrace1,c\rbrace$ 이고 $c$ 는 복소켤레다. $p=5$ 에서 $5=(2+i)(2-i)$ 로 쪼개지고 $\mathrm{Frob_5}=1$ 이다. $p=7$ 은 $\mathbb Z\lbrack i\rbrack$ 에서 소수로 남고 $\mathrm{Frob_7}(i)\equiv i^7=-i$ 이므로 $\mathrm{Frob_7}=c$ 다.

## 밀도

[소 아이디얼](prime-ideals.md)의 집합 $S$ 의 **자연밀도(natural density)** 와 **Dirichlet 밀도(Dirichlet density)** 는 각각 다음 극한이다.

$$
\begin{aligned}
\text{자연밀도}\quad&\lim_{x\to\infty}\frac{\char35{}\lbrace\mathfrak p\in S:N\mathfrak p\le x\rbrace}{\char35{}\lbrace\mathfrak p:N\mathfrak p\le x\rbrace}\cr
\text{Dirichlet 밀도}\quad&\lim_{s\to1^+}\frac{\sum_{\mathfrak p\in S}N\mathfrak p^{-s}}{\log(1/(s-1))}
\end{aligned}
$$

$p\equiv1\pmod4$ 인 소수의 집합은 두 밀도가 모두 $1/2$ 이다.

# 성질

## 분해 양상

$\sigma\in\mathrm{Frob_{\mathfrak p}}$ 의 위수가 $f$ 면 $\mathfrak p$ 위의 소 아이디얼마다 잉여차수가 $f$ 이고 그 개수가 $[L:K]/f$ 다. 켤레류가 항등원이면 $\mathfrak p$ 가 완전분해한다. $\mathbb Q(i)$ 에서 $\mathrm{Frob_7}=c$ 의 위수가 $2$ 이므로 $7$ 위의 소 아이디얼은 잉여차수 $2$ 인 것 하나다.

## 두 밀도의 관계

자연밀도가 있으면 Dirichlet 밀도도 있고 둘이 같다. 역은 일반적으로 성립하지 않는다. Chebotarev 의 원래 증명은 Dirichlet 밀도를 주었고 이후 자연밀도로 강화되었다.

## Chebotarev 밀도 정리

Chebotarev 밀도 정리는 다음 진술이다. $L/K$ 가 유한 Galois 확대이고 $G=\mathrm{Gal}(L/K)$ 이고 $C\subseteq G$ 가 켤레류면

$$
\delta\Big(\Big\lbrace\mathfrak p \text{ 불분기}:\mathrm{Frob_{\mathfrak p}}=C\Big\rbrace\Big)=\frac{\vert C\vert}{\vert G\vert}
$$

이다. 자연밀도로도 성립한다. $C=\lbrace 1\rbrace$ 인 경우 $L$ 에서 완전분해하는 소수의 밀도가 $1/[L:K]$ 다. $\mathbb Q(i)$ 에서는 $\mathrm{Frob_p}=1$ 인 $p\equiv1\pmod4$ 의 밀도가 $1/2$ 이다.

$L=\mathbb Q(\zeta_m)$ 이면 $\mathrm{Gal}\cong(\mathbb Z/m\mathbb Z)^\times$ 이고 $\mathrm{Frob_p}=p\bmod m$ 이므로 정리가 [Dirichlet 의 등차수열 정리](dirichlet-l-functions.md)가 된다. Chebotarev 는 이것을 비아벨 확대로 넓혔고, 증명은 일반 경우를 [원분체](cyclotomic-fields.md) 경우로 환원한다.

## 증명의 요지

$L/K$ 가 아벨이면 [유체론](class-field-theory.md)이 Frobenius 를 광선류군의 원소로 보내고 그 대응이 동형이다. 각 광선류에 소수가 균등하게 들어간다는 주장은 각 Dirichlet 지표 $\chi\ne1$ 에 대해 $L(1,\chi)\ne0$ 이라는 사실에서 나온다. 소수의 분포가 한쪽으로 쏠리면 그 쏠림이 $L$ 함수의 $s=1$ 에서의 영점으로 나타난다.

비아벨인 경우 Chebotarev 는 [Artin L 함수](artin-l-functions.md)의 정함수성을 쓰지 않고 순환 확대로 환원한다. $\sigma\in G$ 에 대해 $H=\langle\sigma\rangle$ 로 두면 $L/L^H$ 가 순환 확대이고, 밑체에 1 의 거듭제곱근을 붙여 아벨 이론과 유체론만으로 밀도를 계산할 수 있다. $L^H$ 에서 얻은 밀도를 $K$ 로 옮기는 단계는 Deuring 의 환원(Deuring's reduction)이다.


## 특수 사례

- Dirichlet 등차수열 정리: $K=\mathbb Q$ 이고 $L=\mathbb Q(\zeta_m)$ 인 경우다. 켤레류가 한원소이므로 각 $a\in(\mathbb Z/m\mathbb Z)^\times$ 에 대해 $p\equiv a\pmod m$ 인 소수의 밀도가 $1/\varphi(m)$ 이다.
- 이차체: $L=\mathbb Q(\sqrt d)$ 면 $G\cong\mathbb Z/2$ 이고, Legendre 기호 $(d/p)$ 가 $1$ 인 소수와 $-1$ 인 소수가 각각 절반이다.
- 다항식의 분해형: $f\in\mathbb Z[x]$ 가 기약이고 $L$ 이 분해체일 때 $f$ 가 법 $p$ 에서 쪼개지는 차수들은 $\mathrm{Frob_p}$ 의 순열 사이클형으로 결정된다. 분해형의 분포가 Galois 군 안의 사이클형 분포와 같다.
- 밀도 1 인 조건: 기약다항식 $f$ 가 거의 모든 $p$ 에서 법 $p$ 의 근을 가지면 모든 Frobenius 가 어떤 근을 고정한다. 근의 고정부분군들은 서로 켤레이고, 유한군은 한 진부분군의 켤레들의 합집합이 될 수 없으므로 $f$ 는 일차식이다. 기약이 아니면 성립하지 않는다. $(x^2-2)(x^2-3)(x^2-6)$ 은 $2$, $3$, $6$ 중 하나가 늘 법 $p$ 의 제곱이라 모든 $p$ 에서 근을 갖지만 $\mathbb Q$ 에서는 근이 없다.

## 유효성의 한계

밀도는 극한이라 유한 구간에서의 오차를 말해 주지 않는다. 오차를 $x$ 와 판별식으로 적은 형태를 유효(effective) 형태라 한다. 무조건적인 결과는 판별식에 지수적으로 의존하고, 일반 [Riemann 가설](riemann-hypothesis.md)을 가정하면 다음으로 개선된다.

$$
\begin{aligned}
\pi_C(x)&=\frac{\vert C\vert}{\vert G\vert}\mathrm{Li}(x)\cr
&\quad+O\Big(\frac{\vert C\vert}{\vert G\vert}\sqrt x\log(d_L\thinspace x^{[L:\mathbb Q]})\Big)
\end{aligned}
$$

두 수체가 같은지 판정하려고 분해형을 비교할 때 몇 개의 소수까지 확인해야 하는지가 이 차이에 달렸다.

[Siegel 영점](siegel-zeros.md)의 가능성 때문에 무조건적인 결과가 나빠진다. 예외적인 실 영점 하나가 특정 켤레류의 소수를 오랫동안 억제할 수 있고, 이를 배제하는 것이 해석적 정수론의 난제다.

## 응용의 형태

Chebotarev 정리를 쓰면 충분히 많은 소수에서의 국소 정보로 대역 대상을 결정할 수 있다.

- Galois 군 계산: 다항식의 분해형을 여러 소수에서 모아 사이클형의 분포를 보면 Galois 군의 후보가 좁혀진다. 계산 대수 시스템이 쓰는 방법이다.
- 표현의 구별: 두 [Galois 표현](galois-representations.md)의 Frobenius 대각합이 밀도 1 의 소수에서 같으면 두 표현이 같다. 모듈러성 증명에서 충분히 많은 $a_p$ 가 같으면 두 표현이 같다는 논증이 이 사실을 사용한다.
- [Sato–Tate 추측](sato-tate.md)과의 대비: Chebotarev 는 유한군 안에서의 [등분포](equidistribution.md)이고 Sato–Tate 는 콤팩트군 안에서의 등분포다. 후자는 $\ell$ 진 표현의 상이 무한군이라 대각합이 연속적으로 퍼지는 경우이며 증명에 대칭 거듭제곱 L 함수의 잠재적 자기동형성(potential automorphy)을 사용한다. 이것은 [Langlands 강령](langlands-program.md)의 함자성의 한 경우다.

# 활용

## 삼차체와 이차 부분체

$f=x^3-x-1$ 의 분해체 $L$ 은 $\mathbb Q(\sqrt{-23})$ 를 부분체로 갖는다. $S_3$ 의 교환자부분군은 항등원과 두 3-순환으로 된 $A_3$ 이고, 그 고정체가 판별식 $-23$ 이 만드는 이차체다.

$(-23/p)=-1$ 인 소수에서는 Frobenius 가 홀순열, 곧 호환이어야 하므로 분해형이 반드시 $(1,2)$ 이고, 그 비율이 $1/2$ 이다. 나머지 절반에서 $(1,1,1)$ 과 $(3)$ 이 $1:2$ 로 갈리는 것은 $S_3$ 의 켤레류 크기가 $1$ 과 $2$ 인 데서 온다.

$\mathbb Q(\sqrt{-23})$ 의 류수는 $3$ 이다. 그 Hilbert 류체(Hilbert class field)가 $L$ 이고, $L$ 에서 완전분해하는 소수는 $\mathbb Q(\sqrt{-23})$ 에서 주 아이디얼의 곱으로 쪼개지는 소수다.

# 연관 문서

## 선수지식

- [유체론](class-field-theory.md)
- [Dirichlet L 함수](dirichlet-l-functions.md)

## 더 알아보기

- [Artin 원시근 추측](artin-primitive-root-conjecture.md)

#number_theory #theorem #field_theory
